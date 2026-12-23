(function () {
  'use strict';

  var STORAGE_KEY = window.INVENTORY_STORAGE_KEY || 'family-inventory-items-v1';
  var BASE_CATEGORIES = window.INVENTORY_CATEGORIES || ['衣服', '鞋子', '数码产品', '家居', '运动', '图书', '其他'];
  var SAMPLE_ITEMS = window.INVENTORY_SAMPLE_ITEMS || [];
  var CUSTOM_OPTION = '__custom__';

  var state = {
    items: [],
    category: '全部',
    keyword: '',
    sort: 'date-desc'
  };

  var el = {
    exportBtn: document.getElementById('exportBtn'),
    importBtn: document.getElementById('importBtn'),
    importFile: document.getElementById('importFile'),
    addBtn: document.getElementById('addBtn'),
    emptyAddBtn: document.getElementById('emptyAddBtn'),
    sampleBanner: document.getElementById('sampleBanner'),
    clearSamplesBtn: document.getElementById('clearSamplesBtn'),
    totalCount: document.getElementById('totalCount'),
    totalSpend: document.getElementById('totalSpend'),
    avgPrice: document.getElementById('avgPrice'),
    categoryCount: document.getElementById('categoryCount'),
    categoryList: document.getElementById('categoryList'),
    resetCategory: document.getElementById('resetCategory'),
    searchInput: document.getElementById('searchInput'),
    sortSelect: document.getElementById('sortSelect'),
    activeCategory: document.getElementById('activeCategory'),
    resultCount: document.getElementById('resultCount'),
    resultSpend: document.getElementById('resultSpend'),
    itemGrid: document.getElementById('itemGrid'),
    emptyState: document.getElementById('emptyState'),
    modal: document.getElementById('modal'),
    modalTitle: document.getElementById('modalTitle'),
    closeModal: document.getElementById('closeModal'),
    cancelBtn: document.getElementById('cancelBtn'),
    itemForm: document.getElementById('itemForm'),
    itemId: document.getElementById('itemId'),
    fieldName: document.getElementById('fieldName'),
    fieldCategory: document.getElementById('fieldCategory'),
    customCategoryRow: document.getElementById('customCategoryRow'),
    fieldCustomCategory: document.getElementById('fieldCustomCategory'),
    fieldBrand: document.getElementById('fieldBrand'),
    fieldPrice: document.getElementById('fieldPrice'),
    fieldDate: document.getElementById('fieldDate'),
    fieldNote: document.getElementById('fieldNote'),
    formError: document.getElementById('formError'),
    toast: document.getElementById('toast')
  };

  var toastTimer = null;
  var storageWarned = false;

  function makeId() {
    return 'item-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
  }

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function formatPrice(n) {
    return '¥' + Number(n || 0).toLocaleString('zh-CN', { maximumFractionDigits: 2 });
  }

  function parseLocalDate(str) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || '');
    if (!m) return null;
    var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return isNaN(d.getTime()) || d.getFullYear() !== Number(m[1]) || d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])
      ? null : d;
  }

  function heldDays(purchaseDate) {
    var bought = parseLocalDate(purchaseDate);
    if (!bought) return 0;
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.max(1, Math.round((today - bought) / 86400000) + 1);
  }

  function formatDailyCost(price, days) {
    if (!days) return '—';
    var value = Number(price || 0) / days;
    if (value > 0 && value < 0.01) return '< ¥0.01/天';
    return '¥' + value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '/天';
  }

  function normalizeRecord(o) {
    if (!o || typeof o !== 'object' || !o.name) return null;
    var date = String(o.purchaseDate || '');
    var price = Number(o.price);
    return {
      id: o.id ? String(o.id) : makeId(),
      name: String(o.name).trim(),
      category: String(o.category || '其他').trim() || '其他',
      brand: String(o.brand || '').trim(),
      price: isFinite(price) && price >= 0 ? price : 0,
      purchaseDate: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : '',
      note: String(o.note || '').trim(),
      isSample: !!o.isSample
    };
  }

  function cloneSamples() {
    return SAMPLE_ITEMS.map(function (item) {
      return Object.assign({}, item);
    }).filter(normalizeRecord);
  }

  function loadItems() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) return cloneSamples();
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return cloneSamples();
      return parsed.map(normalizeRecord).filter(Boolean);
    } catch (e) {
      return cloneSamples();
    }
  }

  function saveItems() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch (e) {
      if (!storageWarned) {
        storageWarned = true;
        toast('浏览器本地存储不可用，数据无法持久保存');
      }
    }
  }

  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.hidden = true; }, 2500);
  }

  function visibleItems() {
    var kw = state.keyword.trim().toLowerCase();
    var list = state.items.filter(function (item) {
      if (state.category !== '全部' && item.category !== state.category) return false;
      if (kw) {
        var hay = [item.name, item.category, item.brand, item.note].join(' ').toLowerCase();
        if (hay.indexOf(kw) === -1) return false;
      }
      return true;
    });
    list.sort(function (a, b) {
      if (state.sort === 'date-desc' || state.sort === 'date-asc') {
        var d = (a.purchaseDate || '').localeCompare(b.purchaseDate || '');
        if (d) return state.sort === 'date-desc' ? -d : d;
      } else if (state.sort === 'price-desc' || state.sort === 'price-asc') {
        var p = a.price - b.price;
        if (p) return state.sort === 'price-desc' ? -p : p;
      } else if (state.sort === 'name') {
        var n = a.name.localeCompare(b.name, 'zh-CN');
        if (n) return n;
      }
      return (a.purchaseDate || '').localeCompare(b.purchaseDate || '') || a.name.localeCompare(b.name, 'zh-CN');
    });
    return list;
  }

  function renderBanner() {
    el.sampleBanner.hidden = !state.items.some(function (item) { return item.isSample; });
  }

  function renderSummary() {
    var total = state.items.length;
    var sum = state.items.reduce(function (acc, item) { return acc + item.price; }, 0);
    var cats = {};
    state.items.forEach(function (item) { cats[item.category] = true; });
    el.totalCount.textContent = total;
    el.totalSpend.textContent = formatPrice(sum);
    el.avgPrice.textContent = formatPrice(total ? sum / total : 0);
    el.categoryCount.textContent = Object.keys(cats).length;
  }

  function categoryStats() {
    var map = {};
    state.items.forEach(function (item) {
      if (!map[item.category]) map[item.category] = { name: item.category, count: 0, sum: 0 };
      map[item.category].count++;
      map[item.category].sum += item.price;
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) {
      var ia = BASE_CATEGORIES.indexOf(a.name);
      var ib = BASE_CATEGORIES.indexOf(b.name);
      if (ia !== -1 || ib !== -1) {
        if (ia === -1) return 1;
        if (ib === -1) return -1;
        return ia - ib;
      }
      return a.name.localeCompare(b.name, 'zh-CN');
    });
  }

  function renderCategories() {
    var stats = categoryStats();
    var totalSum = state.items.reduce(function (acc, item) { return acc + item.price; }, 0);
    var maxSum = stats.reduce(function (m, s) { return Math.max(m, s.sum); }, 0) || 1;

    function row(category, count, sum, percent) {
      var active = state.category === category ? ' active' : '';
      return '<button type="button" class="category-row' + active + '" data-category="' + escapeHtml(category) + '">' +
        '<div class="category-top"><span class="category-name">' + escapeHtml(category) + '</span>' +
        '<span class="category-count">' + count + ' 件</span></div>' +
        '<div class="category-sum">' + formatPrice(sum) + '</div>' +
        '<div class="category-bar"><i style="width:' + Math.round(percent * 100) + '%"></i></div>' +
        '</button>';
    }

    var html = row('全部', state.items.length, totalSum, 1);
    stats.forEach(function (s) {
      html += row(s.name, s.count, s.sum, s.sum / maxSum);
    });
    el.categoryList.innerHTML = html;
    el.activeCategory.textContent = state.category === '全部' ? '全部分类' : state.category;
  }

  function renderItems() {
    var list = visibleItems();
    el.resultCount.textContent = list.length;
    el.resultSpend.textContent = '合计 ' + formatPrice(list.reduce(function (acc, item) { return acc + item.price; }, 0));
    el.emptyState.hidden = list.length > 0;
    if (!list.length) {
      el.itemGrid.innerHTML = '';
      return;
    }
    var html = '';
    list.forEach(function (item) {
      var days = heldDays(item.purchaseDate);
      html += '<article class="item-card" data-id="' + escapeHtml(item.id) + '">' +
        '<div class="item-top"><div>' +
          '<span class="badge">' + escapeHtml(item.category) + '</span>' +
          (item.isSample ? '<span class="badge sample-badge">示例</span>' : '') +
        '</div><div class="item-actions">' +
          '<button type="button" class="icon-btn" data-action="edit">编辑</button>' +
          '<button type="button" class="icon-btn delete" data-action="delete">删除</button>' +
        '</div></div>' +
        '<h3 class="item-name">' + escapeHtml(item.name) + '</h3>' +
        (item.brand ? '<p class="item-brand">' + escapeHtml(item.brand) + '</p>' : '') +
        '<div class="item-price">' + formatPrice(item.price) + '</div>' +
        '<div class="item-daily">日均成本 <strong>' + formatDailyCost(item.price, days) + '</strong></div>' +
        '<div class="item-date">买入时间：' + escapeHtml(item.purchaseDate || '未填写') +
          (days ? ' · 持有 ' + days + ' 天' : '') + '</div>' +
        (item.note ? '<p class="item-note">' + escapeHtml(item.note) + '</p>' : '') +
        '</article>';
    });
    el.itemGrid.innerHTML = html;
  }

  function renderAll() {
    renderBanner();
    renderSummary();
    renderCategories();
    renderItems();
  }

  function toggleCustomRow() {
    el.customCategoryRow.hidden = el.fieldCategory.value !== CUSTOM_OPTION;
  }

  function populateCategorySelect(selected) {
    var cats = BASE_CATEGORIES.slice();
    state.items.forEach(function (item) {
      if (cats.indexOf(item.category) === -1) cats.push(item.category);
    });
    if (selected && cats.indexOf(selected) === -1) cats.push(selected);
    var html = cats.map(function (c) {
      return '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + '</option>';
    }).join('');
    html += '<option value="' + CUSTOM_OPTION + '">自定义分类…</option>';
    el.fieldCategory.innerHTML = html;
    el.fieldCategory.value = selected && cats.indexOf(selected) !== -1 ? selected : cats[0];
    toggleCustomRow();
  }

  function openModal(item) {
    el.itemId.value = item ? item.id : '';
    el.modalTitle.textContent = item ? '编辑物品' : '新增物品';
    el.fieldName.value = item ? item.name : '';
    populateCategorySelect(item ? item.category : BASE_CATEGORIES[0]);
    el.fieldCustomCategory.value = '';
    el.fieldBrand.value = item ? item.brand : '';
    el.fieldPrice.value = item ? item.price : '';
    el.fieldDate.value = item ? item.purchaseDate : todayStr();
    el.fieldNote.value = item ? item.note : '';
    el.formError.hidden = true;
    el.modal.hidden = false;
    setTimeout(function () { el.fieldName.focus(); }, 0);
  }

  function closeModal() {
    el.modal.hidden = true;
  }

  function showFormError(msg) {
    el.formError.textContent = msg;
    el.formError.hidden = false;
  }

  function submitForm(e) {
    e.preventDefault();
    var name = el.fieldName.value.trim();
    var priceRaw = el.fieldPrice.value.trim();
    var price = Number(priceRaw);
    var date = el.fieldDate.value.trim();
    var category = el.fieldCategory.value === CUSTOM_OPTION
      ? el.fieldCustomCategory.value.trim()
      : el.fieldCategory.value;

    if (!name) return showFormError('请填写物品名称');
    if (!category) return showFormError('请选择或填写分类');
    if (priceRaw === '' || !isFinite(price) || price < 0) return showFormError('请填写有效的买入价格（非负数）');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return showFormError('请选择买入时间');

    var id = el.itemId.value;
    var existing = id ? state.items.filter(function (i) { return i.id === id; })[0] : null;
    var record = {
      id: existing ? existing.id : makeId(),
      name: name,
      category: category,
      brand: el.fieldBrand.value.trim(),
      price: price,
      purchaseDate: date,
      note: el.fieldNote.value.trim(),
      isSample: false
    };

    if (existing) {
      state.items[state.items.indexOf(existing)] = record;
      toast('已更新物品');
    } else {
      state.items.unshift(record);
      toast('已新增物品');
    }
    saveItems();
    renderAll();
    closeModal();
  }

  function deleteItem(id) {
    var item = state.items.filter(function (i) { return i.id === id; })[0];
    if (!item) return;
    if (!window.confirm('确定删除「' + item.name + '」吗？')) return;
    state.items = state.items.filter(function (i) { return i.id !== id; });
    saveItems();
    renderAll();
    toast('已删除物品');
  }

  function clearSamples() {
    if (!window.confirm('确定清空所有示例数据吗？此操作只删除带「示例」标记的物品。')) return;
    state.items = state.items.filter(function (i) { return !i.isSample; });
    saveItems();
    renderAll();
    toast('已清空示例数据');
  }

  function exportData() {
    var blob = new Blob([JSON.stringify(state.items, null, 2)], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = '家庭物品清单-' + todayStr() + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast('已导出备份文件');
  }

  function importData(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) throw new Error('invalid');
        var items = parsed.map(normalizeRecord).filter(Boolean);
        if (!window.confirm('导入将替换当前清单（共 ' + items.length + ' 件物品），确定继续吗？')) return;
        state.items = items;
        state.category = '全部';
        state.keyword = '';
        el.searchInput.value = '';
        saveItems();
        renderAll();
        toast('已导入 ' + items.length + ' 件物品');
      } catch (err) {
        toast('导入失败：文件内容不是有效的物品清单 JSON');
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  function bindEvents() {
    el.addBtn.addEventListener('click', function () { openModal(null); });
    el.emptyAddBtn.addEventListener('click', function () { openModal(null); });
    el.closeModal.addEventListener('click', closeModal);
    el.cancelBtn.addEventListener('click', closeModal);
    el.modal.querySelector('[data-close="true"]').addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !el.modal.hidden) closeModal();
    });
    el.fieldCategory.addEventListener('change', toggleCustomRow);
    el.itemForm.addEventListener('submit', submitForm);

    el.itemGrid.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-action]');
      if (!btn) return;
      var card = e.target.closest('.item-card');
      if (!card) return;
      var id = card.getAttribute('data-id');
      var item = state.items.filter(function (i) { return i.id === id; })[0];
      if (!item) return;
      if (btn.getAttribute('data-action') === 'edit') openModal(item);
      else if (btn.getAttribute('data-action') === 'delete') deleteItem(id);
    });

    el.categoryList.addEventListener('click', function (e) {
      var btn = e.target.closest('.category-row');
      if (!btn) return;
      state.category = btn.getAttribute('data-category');
      renderCategories();
      renderItems();
    });
    el.resetCategory.addEventListener('click', function () {
      state.category = '全部';
      renderCategories();
      renderItems();
    });

    el.searchInput.addEventListener('input', function () {
      state.keyword = el.searchInput.value;
      renderItems();
    });
    el.sortSelect.addEventListener('change', function () {
      state.sort = el.sortSelect.value;
      renderItems();
    });
    el.clearSamplesBtn.addEventListener('click', clearSamples);

    el.exportBtn.addEventListener('click', exportData);
    el.importBtn.addEventListener('click', function () { el.importFile.click(); });
    el.importFile.addEventListener('change', function () {
      importData(el.importFile.files[0]);
      el.importFile.value = '';
    });
  }

  state.items = loadItems();
  renderAll();
  bindEvents();
})();
