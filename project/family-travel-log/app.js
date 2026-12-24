(function () {
  'use strict';

  const STORAGE_KEY = 'family-travel-log-v1';
  const CATEGORIES = window.TRAVEL_CATEGORIES;
  const CATEGORY_KEYS = Object.keys(CATEGORIES);
  const $ = (sel) => document.querySelector(sel);

  function cloneSeed() {
    return JSON.parse(JSON.stringify(window.TRAVEL_SEED_DATA));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneSeed();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.trips) || !Array.isArray(parsed.records)) return cloneSeed();
      return parsed;
    } catch (err) {
      return cloneSeed();
    }
  }

  let state = loadState();
  let filters = { tripId: 'all', category: 'all', keyword: '' };
  let toastTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      showToast('浏览器本地存储不可用，本次改动只在当前页面有效');
    }
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMoney(value) {
    const num = Number(value) || 0;
    return '¥' + num.toLocaleString('zh-CN', {
      minimumFractionDigits: Number.isInteger(num) ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function formatDate(str) {
    if (!str) return '';
    const parts = String(str).split('-');
    if (parts.length !== 3) return str;
    return parts[0] + '年' + Number(parts[1]) + '月' + Number(parts[2]) + '日';
  }

  function formatRange(start, end) {
    if (!start) return '';
    if (!end || start === end) return formatDate(start);
    const a = String(start).split('-');
    const b = String(end).split('-');
    if (a[0] === b[0] && a.length === 3 && b.length === 3) {
      return a[0] + '.' + a[1] + '.' + a[2] + ' – ' + b[1] + '.' + b[2];
    }
    return formatDate(start) + ' – ' + formatDate(end);
  }

  function sumRecords(list) {
    return list.reduce((acc, r) => acc + (Number(r.amount) || 0), 0);
  }

  function uid(prefix) {
    return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function todayStr() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function showToast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function sortedTrips() {
    return state.trips.slice().sort((a, b) => String(b.startDate || '').localeCompare(String(a.startDate || '')));
  }

  function tripById(id) {
    return state.trips.find((t) => t.id === id);
  }

  function scopedRecords() {
    return filters.tripId === 'all'
      ? state.records.slice()
      : state.records.filter((r) => r.tripId === filters.tripId);
  }

  function visibleRecords() {
    const keyword = filters.keyword.trim().toLowerCase();
    return scopedRecords().filter((r) => {
      if (filters.category !== 'all' && r.category !== filters.category) return false;
      if (!keyword) return true;
      const trip = tripById(r.tripId);
      const cat = CATEGORIES[r.category];
      const haystack = [
        r.title, r.place, r.note, r.date,
        cat ? cat.label : '',
        trip ? trip.title : '',
        trip ? trip.destination : ''
      ].join(' ').toLowerCase();
      return haystack.indexOf(keyword) !== -1;
    });
  }

  /* ---------- Render ---------- */
  function renderAll() {
    renderStats();
    renderCharts();
    renderFilters();
    renderTrips();
  }

  function renderStats() {
    const records = scopedRecords();
    const trips = filters.tripId === 'all'
      ? state.trips
      : state.trips.filter((t) => t.id === filters.tripId);
    const total = sumRecords(records);
    const avg = trips.length ? total / trips.length : 0;
    const catTotals = CATEGORY_KEYS.map((key) => ({
      key,
      amount: sumRecords(records.filter((r) => r.category === key))
    })).sort((a, b) => b.amount - a.amount);
    const top = catTotals[0];
    const topLabel = top && top.amount > 0 ? CATEGORIES[top.key].label : '暂无';
    const topNote = top && top.amount > 0 ? topLabel + '共 ' + formatMoney(top.amount) : '记一笔后即可统计';

    const cards = [
      { label: '累计出行花费', value: formatMoney(total), note: '共 ' + records.length + ' 笔记录', color: '#d96b52' },
      { label: '出行行程', value: String(trips.length), unit: '次', note: '每次旅程都是一段回忆', color: '#2d5b5e' },
      { label: '单次平均花费', value: formatMoney(avg), note: trips.length ? '按行程数平均' : '暂无行程', color: '#5b8fc7' },
      { label: '花费最多分类', value: topLabel, note: topNote, color: '#d98a4e' }
    ];

    $('#stats-grid').innerHTML = cards.map((c) =>
      '<div class="stat-card" style="--stat-color:' + c.color + '">' +
        '<div class="stat-label">' + escapeHtml(c.label) + '</div>' +
        '<div class="stat-value">' + escapeHtml(c.value) + (c.unit ? '<span class="unit">' + escapeHtml(c.unit) + '</span>' : '') + '</div>' +
        '<div class="stat-note">' + escapeHtml(c.note) + '</div>' +
      '</div>'
    ).join('');
  }

  function renderCharts() {
    const records = scopedRecords();
    const total = sumRecords(records);
    const currentTrip = filters.tripId === 'all' ? null : tripById(filters.tripId);
    $('#chart-scope-hint').textContent = currentTrip ? currentTrip.title : '全部行程';

    const radius = 68;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    let segments = '';
    const legendItems = [];

    CATEGORY_KEYS.forEach((key) => {
      const cat = CATEGORIES[key];
      const amount = sumRecords(records.filter((r) => r.category === key));
      const pct = total > 0 ? (amount / total) * 100 : 0;
      if (amount > 0) {
        const len = (amount / total) * circumference;
        segments += '<circle cx="88" cy="88" r="' + radius + '" fill="none" stroke="' + cat.color +
          '" stroke-width="20" stroke-dasharray="' + len.toFixed(2) + ' ' + (circumference - len).toFixed(2) +
          '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 88 88)"/>';
        offset += len;
      }
      legendItems.push(
        '<li>' +
          '<span class="legend-dot" style="background:' + cat.color + '"></span>' +
          '<span class="legend-name">' + escapeHtml(cat.label) + '</span>' +
          '<span class="legend-amount">' + formatMoney(amount) + '</span>' +
          '<span class="legend-pct">' + pct.toFixed(0) + '%</span>' +
        '</li>'
      );
    });

    $('#donut-chart').innerHTML =
      '<svg viewBox="0 0 176 176" width="176" height="176" role="img" aria-label="分类花费占比环形图">' +
        '<circle cx="88" cy="88" r="' + radius + '" fill="none" stroke="#eeeae1" stroke-width="20"/>' +
        segments +
      '</svg>' +
      '<div class="donut-center"><small>总花费</small><strong>' + formatMoney(total) + '</strong></div>';
    $('#donut-legend').innerHTML = legendItems.join('');

    const tripTotals = sortedTrips().map((t) => ({
      id: t.id,
      title: t.title,
      amount: sumRecords(state.records.filter((r) => r.tripId === t.id))
    })).filter((t) => t.amount > 0).sort((a, b) => b.amount - a.amount);

    const max = tripTotals.length ? tripTotals[0].amount : 0;
    $('#trip-bars').innerHTML = tripTotals.length
      ? tripTotals.map((t) =>
          '<div class="bar-item" data-bar-trip="' + escapeHtml(t.id) + '" title="点击筛选该行程">' +
            '<div class="bar-top"><span class="bar-name">' + escapeHtml(t.title) + '</span>' +
            '<span class="bar-amount">' + formatMoney(t.amount) + '</span></div>' +
            '<div class="bar-track"><div class="bar-fill" style="width:' + ((t.amount / max) * 100).toFixed(1) + '%"></div></div>' +
          '</div>'
        ).join('')
      : '<p class="panel-hint">暂无行程花费</p>';
  }

  function renderFilters() {
    const tripSelect = $('#filter-trip');
    tripSelect.innerHTML = '<option value="all">全部行程（' + state.trips.length + '）</option>' +
      sortedTrips().map((t) =>
        '<option value="' + escapeHtml(t.id) + '">' + escapeHtml(t.title) + '</option>'
      ).join('');
    if (filters.tripId !== 'all' && !tripById(filters.tripId)) filters.tripId = 'all';
    tripSelect.value = filters.tripId;

    const scoped = scopedRecords();
    const chips = [{ key: 'all', label: '全部', count: scoped.length }].concat(
      CATEGORY_KEYS.map((key) => ({
        key,
        label: CATEGORIES[key].label,
        count: scoped.filter((r) => r.category === key).length
      }))
    );
    $('#filter-categories').innerHTML = chips.map((c) =>
      '<button type="button" class="chip' + (filters.category === c.key ? ' active' : '') +
      '" data-category="' + c.key + '">' + escapeHtml(c.label) +
      '<span class="chip-count">' + c.count + '</span></button>'
    ).join('');

    const matched = visibleRecords();
    $('#result-summary').innerHTML =
      '显示 <strong>' + matched.length + '</strong> 笔记录 · 合计 <strong>' + formatMoney(sumRecords(matched)) + '</strong>';
  }

  function renderTrips() {
    const matched = visibleRecords();
    const container = $('#trip-list');

    if (!matched.length) {
      container.innerHTML =
        '<div class="empty-state">' +
          '<div class="empty-mark">游</div>' +
          '<h3>还没有符合条件的记录</h3>' +
          '<p>换个筛选条件，或者记下刚刚发生的一段美好旅程吧。</p>' +
          '<button type="button" class="btn btn-primary" data-action="new-record">＋ 记一笔花费</button>' +
        '</div>';
      return;
    }

    const trips = sortedTrips().filter((t) => matched.some((r) => r.tripId === t.id));
    container.innerHTML = trips.map((trip, index) => {
      const records = matched
        .filter((r) => r.tripId === trip.id)
        .sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
      const total = sumRecords(records);

      const cards = records.map((r) => {
        const cat = CATEGORIES[r.category] || CATEGORIES.other;
        return '<article class="record-card">' +
          '<div class="cat-badge" style="background:' + cat.color + '">' + cat.badge + '</div>' +
          '<div class="record-main">' +
            '<div class="record-top">' +
              '<span class="record-title" title="' + escapeHtml(r.title) + '">' + escapeHtml(r.title) + '</span>' +
              '<span class="record-amount">' + formatMoney(r.amount) + '</span>' +
            '</div>' +
            '<div class="record-meta">' +
              '<span class="record-tag" style="color:' + cat.color + '">' + cat.label + '</span>' +
              (r.date ? '<span>' + escapeHtml(formatDate(r.date)) + '</span>' : '') +
              (r.place ? '<span>' + escapeHtml(r.place) + '</span>' : '') +
            '</div>' +
            (r.note ? '<p class="record-note">' + escapeHtml(r.note) + '</p>' : '') +
            '<div class="record-tools">' +
              '<button type="button" class="btn btn-mini" data-action="edit-record" data-id="' + escapeHtml(r.id) + '">编辑</button>' +
              '<button type="button" class="btn btn-mini danger" data-action="delete-record" data-id="' + escapeHtml(r.id) + '">删除</button>' +
            '</div>' +
          '</div>' +
        '</article>';
      }).join('');

      return '<section class="trip-section">' +
        '<div class="trip-head">' +
          '<div class="trip-title-wrap">' +
            '<div class="trip-index">' + String(index + 1).padStart(2, '0') + '</div>' +
            '<div>' +
              '<h3 class="trip-title">' + escapeHtml(trip.title) + '</h3>' +
              '<div class="trip-meta">' +
                (trip.destination ? '<span>' + escapeHtml(trip.destination) + '</span>' : '') +
                (trip.startDate ? '<span>' + escapeHtml(formatRange(trip.startDate, trip.endDate)) + '</span>' : '') +
                '<span>' + records.length + ' 笔记录</span>' +
              '</div>' +
              (trip.note ? '<p class="trip-note">' + escapeHtml(trip.note) + '</p>' : '') +
            '</div>' +
          '</div>' +
          '<div class="trip-right">' +
            '<div class="trip-total"><small>本次花费</small><strong>' + formatMoney(total) + '</strong></div>' +
            '<div class="trip-actions">' +
              '<button type="button" class="btn btn-mini" data-action="edit-trip" data-id="' + escapeHtml(trip.id) + '">编辑行程</button>' +
              '<button type="button" class="btn btn-mini danger" data-action="delete-trip" data-id="' + escapeHtml(trip.id) + '">删除</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="trip-body"><div class="record-grid">' + cards + '</div></div>' +
      '</section>';
    }).join('');
  }

  /* ---------- Modals ---------- */
  function openModal(id) {
    $('#' + id).hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    $('#' + id).hidden = true;
    if (document.querySelectorAll('.modal-backdrop:not([hidden])').length === 0) {
      document.body.style.overflow = '';
    }
  }

  function defaultDateForTrip(tripId) {
    const trip = tripById(tripId);
    const today = todayStr();
    if (!trip || !trip.startDate) return today;
    if (today < trip.startDate) return trip.startDate;
    if (trip.endDate && today > trip.endDate) return trip.endDate;
    return today;
  }

  function openRecordModal(recordId) {
    if (!state.trips.length) {
      showToast('请先新建一个行程，再记录花费');
      openTripModal();
      return;
    }
    const form = $('#record-form');
    form.reset();
    form.elements.id.value = '';

    $('#record-trip').innerHTML = sortedTrips().map((t) =>
      '<option value="' + escapeHtml(t.id) + '">' + escapeHtml(t.title) + '</option>'
    ).join('');
    $('#record-category').innerHTML = CATEGORY_KEYS.map((key) =>
      '<option value="' + key + '">' + CATEGORIES[key].label + '</option>'
    ).join('');

    const record = recordId ? state.records.find((r) => r.id === recordId) : null;
    if (record) {
      $('#record-modal-title').textContent = '编辑花费记录';
      form.elements.id.value = record.id;
      form.elements.tripId.value = record.tripId;
      form.elements.category.value = record.category;
      form.elements.title.value = record.title || '';
      form.elements.date.value = record.date || '';
      form.elements.amount.value = record.amount;
      form.elements.place.value = record.place || '';
      form.elements.note.value = record.note || '';
    } else {
      $('#record-modal-title').textContent = '记一笔花费';
      const tripId = filters.tripId !== 'all' ? filters.tripId : sortedTrips()[0].id;
      form.elements.tripId.value = tripId;
      form.elements.category.value = filters.category !== 'all' ? filters.category : 'food';
      form.elements.date.value = defaultDateForTrip(tripId);
    }
    openModal('record-modal');
    form.elements.title.focus();
  }

  function openTripModal(tripId) {
    const form = $('#trip-form');
    form.reset();
    form.elements.id.value = '';
    const trip = tripId ? tripById(tripId) : null;
    if (trip) {
      $('#trip-modal-title').textContent = '编辑行程';
      form.elements.id.value = trip.id;
      form.elements.title.value = trip.title || '';
      form.elements.destination.value = trip.destination || '';
      form.elements.startDate.value = trip.startDate || '';
      form.elements.endDate.value = trip.endDate || '';
      form.elements.note.value = trip.note || '';
    } else {
      $('#trip-modal-title').textContent = '新建行程';
      form.elements.startDate.value = todayStr();
      form.elements.endDate.value = todayStr();
    }
    openModal('trip-modal');
    form.elements.title.focus();
  }

  /* ---------- Import / Export ---------- */
  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '家庭游行记录-' + todayStr() + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('已导出 JSON 备份');
  }

  function importData(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.trips) || !Array.isArray(parsed.records)) {
          throw new Error('格式不正确');
        }
        if (!confirm('导入将覆盖当前所有行程与记录，确定继续吗？')) return;
        state = parsed;
        filters = { tripId: 'all', category: 'all', keyword: '' };
        $('#filter-keyword').value = '';
        saveState();
        renderAll();
        showToast('已导入 ' + parsed.trips.length + ' 个行程、' + parsed.records.length + ' 笔记录');
      } catch (err) {
        showToast('导入失败：请选择有效的记录 JSON 文件');
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  /* ---------- Events ---------- */
  $('#filter-trip').addEventListener('change', (e) => {
    filters.tripId = e.target.value;
    renderAll();
  });

  $('#filter-categories').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-category]');
    if (!chip) return;
    filters.category = chip.dataset.category;
    renderAll();
  });

  $('#filter-keyword').addEventListener('input', (e) => {
    filters.keyword = e.target.value;
    renderFilters();
    renderTrips();
  });

  $('#trip-bars').addEventListener('click', (e) => {
    const bar = e.target.closest('[data-bar-trip]');
    if (!bar) return;
    filters.tripId = filters.tripId === bar.dataset.barTrip ? 'all' : bar.dataset.barTrip;
    renderAll();
  });

  $('#btn-new-record').addEventListener('click', () => openRecordModal());
  $('#btn-new-trip').addEventListener('click', () => openTripModal());
  $('#btn-export').addEventListener('click', exportData);
  $('#btn-import').addEventListener('click', () => $('#file-import').click());
  $('#file-import').addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) importData(e.target.files[0]);
    e.target.value = '';
  });
  $('#btn-reset').addEventListener('click', () => {
    if (!confirm('恢复示例数据将覆盖当前所有内容，确定继续吗？')) return;
    state = cloneSeed();
    filters = { tripId: 'all', category: 'all', keyword: '' };
    $('#filter-keyword').value = '';
    saveState();
    renderAll();
    showToast('已恢复示例数据');
  });

  document.addEventListener('click', (e) => {
    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) { closeModal(closeBtn.dataset.closeModal); return; }
    if (e.target.classList.contains('modal-backdrop')) { closeModal(e.target.id); return; }

    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.action;
    const id = actionEl.dataset.id;

    if (action === 'new-record') { openRecordModal(); return; }
    if (action === 'edit-record') { openRecordModal(id); return; }
    if (action === 'edit-trip') { openTripModal(id); return; }

    if (action === 'delete-record') {
      const record = state.records.find((r) => r.id === id);
      if (record && confirm('确定删除「' + record.title + '」这笔记录吗？')) {
        state.records = state.records.filter((r) => r.id !== id);
        saveState();
        renderAll();
        showToast('记录已删除');
      }
    }
    if (action === 'delete-trip') {
      const trip = tripById(id);
      if (trip && confirm('确定删除行程「' + trip.title + '」及其下所有花费记录吗？')) {
        state.trips = state.trips.filter((t) => t.id !== id);
        state.records = state.records.filter((r) => r.tripId !== id);
        if (filters.tripId === id) filters.tripId = 'all';
        saveState();
        renderAll();
        showToast('行程已删除');
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.modal-backdrop:not([hidden])').forEach((m) => closeModal(m.id));
  });

  $('#record-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const amount = Number(form.elements.amount.value);
    if (isNaN(amount) || amount < 0) { showToast('请输入有效的花费金额'); return; }
    const data = {
      id: form.elements.id.value || uid('r'),
      tripId: form.elements.tripId.value,
      category: form.elements.category.value,
      title: form.elements.title.value.trim(),
      date: form.elements.date.value,
      place: form.elements.place.value.trim(),
      amount: amount,
      note: form.elements.note.value.trim()
    };
    if (!data.title) { showToast('请填写项目名称'); return; }
    const idx = state.records.findIndex((r) => r.id === data.id);
    if (idx >= 0) state.records[idx] = data;
    else state.records.push(data);
    saveState();
    closeModal('record-modal');
    renderAll();
    showToast(idx >= 0 ? '记录已更新' : '已记下这笔花费');
  });

  $('#trip-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const startDate = form.elements.startDate.value;
    const endDate = form.elements.endDate.value;
    if (startDate && endDate && endDate < startDate) {
      showToast('返程日期不能早于出发日期');
      return;
    }
    const data = {
      id: form.elements.id.value || uid('trip'),
      title: form.elements.title.value.trim(),
      destination: form.elements.destination.value.trim(),
      startDate: startDate,
      endDate: endDate,
      note: form.elements.note.value.trim()
    };
    if (!data.title) { showToast('请填写行程名称'); return; }
    const idx = state.trips.findIndex((t) => t.id === data.id);
    if (idx >= 0) state.trips[idx] = data;
    else state.trips.push(data);
    saveState();
    closeModal('trip-modal');
    renderAll();
    showToast(idx >= 0 ? '行程已更新' : '新行程已创建');
  });

  renderAll();
})();
