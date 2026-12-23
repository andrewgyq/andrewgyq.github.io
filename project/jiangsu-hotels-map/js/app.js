(function () {
  'use strict';

  var CITY_ORDER = ['无锡', '常州', '苏州', '南通', '泰州', '上海'];
  var STAR_PATH = 'path://M12 2l2.9 6.2 6.8.9-4.9 4.7 1.2 6.7L12 17.3 6 20.5l1.2-6.7L2.3 9.1l6.8-.9z';

  var hotels = Array.isArray(window.JIANGSU_HOTELS) ? window.JIANGSU_HOTELS : [];
  var home = window.HOME_MARKER || null;
  var geoJson = window.JIANGSU_GEOJSON;
  var districtGeoJson = window.JIANGSU_DISTRICTS;

  var state = {
    city: '全部',
    brand: '全部',
    sort: 'city',
    selected: null,
    chart: null,
    cityCenters: {}
  };

  var el = {
    map: document.getElementById('map'),
    chips: document.getElementById('cityChips'),
    brandChips: document.getElementById('brandChips'),
    list: document.getElementById('hotelList'),
    listCount: document.getElementById('listCount'),
    sort: document.getElementById('sortSelect'),
    empty: document.getElementById('emptyState'),
    resetCity: document.getElementById('resetCity'),
    resetBrand: document.getElementById('resetBrand'),
    detail: document.getElementById('detailCard'),
    detailStar: document.querySelector('.detail-star'),
    detailName: document.getElementById('detailName'),
    detailCity: document.getElementById('detailCity'),
    detailAddress: document.getElementById('detailAddress'),
    detailDistrict: document.getElementById('detailDistrict'),
    detailCoord: document.getElementById('detailCoord'),
    detailOpenDate: document.getElementById('detailOpenDate'),
    detailStayed: document.getElementById('detailStayed'),
    detailSource: document.getElementById('detailSource'),
    detailNav: document.getElementById('detailNav'),
    closeDetail: document.getElementById('closeDetail')
  };

  function normalizeCity(name) {
    if (!name) return '其他';
    var s = String(name);
    for (var i = 0; i < CITY_ORDER.length; i++) {
      if (s.indexOf(CITY_ORDER[i]) === 0 || s === CITY_ORDER[i]) return CITY_ORDER[i];
    }
    return s.replace(/市$/, '');
  }

  function prepareData() {
    hotels.forEach(function (h, idx) {
      h.city = normalizeCity(h.city);
      h.source = h.source || '其他';
      h.brand = h.brand || h.source;
      h._id = idx;
      h.lng = Number(h.lng);
      h.lat = Number(h.lat);
    });
    hotels.sort(function (a, b) {
      var d = CITY_ORDER.indexOf(a.city) - CITY_ORDER.indexOf(b.city);
      return d !== 0 ? d : a.name.localeCompare(b.name, 'zh-CN');
    });

    if (geoJson && geoJson.features) {
      geoJson.features.forEach(function (f) {
        var name = f.properties && f.properties.name;
        var center = f.properties && f.properties.center;
        if (name && center) state.cityCenters[String(name).replace(/市$/, '')] = center;
      });
    }
  }

  function compareByCity(a, b) {
    var d = CITY_ORDER.indexOf(a.city) - CITY_ORDER.indexOf(b.city);
    return d !== 0 ? d : a.name.localeCompare(b.name, 'zh-CN');
  }

  function sortHotels(list) {
    var result = list.slice();
    if (state.sort === 'openDate-desc' || state.sort === 'openDate-asc') {
      var dir = state.sort === 'openDate-desc' ? -1 : 1;
      result.sort(function (a, b) {
        var da = a.openDate || '';
        var db = b.openDate || '';
        if (!da && !db) return compareByCity(a, b);
        if (!da) return 1;
        if (!db) return -1;
        if (da !== db) return da < db ? -dir : dir;
        return compareByCity(a, b);
      });
    } else {
      result.sort(compareByCity);
    }
    return result;
  }

  function filteredHotels() {
    return sortHotels(hotels.filter(function (h) {
      if (state.city !== '全部' && h.city !== state.city) return false;
      if (state.brand !== '全部' && h.source !== state.brand) return false;
      return true;
    }));
  }

  function renderChips() {
    var counts = {};
    hotels.forEach(function (h) { counts[h.city] = (counts[h.city] || 0) + 1; });
    var html = '<button type="button" class="chip' + (state.city === '全部' ? ' active' : '') + '" data-city="全部">全部 <span class="chip-num">' + hotels.length + '</span></button>';
    CITY_ORDER.forEach(function (city) {
      var n = counts[city] || 0;
      if (!n) return;
      html += '<button type="button" class="chip' + (state.city === city ? ' active' : '') + '" data-city="' + city + '">' + city + ' <span class="chip-num">' + n + '</span></button>';
    });
    el.chips.innerHTML = html;
  }

  function renderBrandChips() {
    var counts = {};
    var brands = [];
    hotels.forEach(function (h) {
      if (!counts[h.source]) brands.push(h.source);
      counts[h.source] = (counts[h.source] || 0) + 1;
    });
    brands.sort(function (a, b) {
      return counts[b] - counts[a] || a.localeCompare(b, 'zh-CN');
    });

    var html = '<button type="button" class="chip' + (state.brand === '全部' ? ' active' : '') + '" data-brand="全部">全部 <span class="chip-num">' + hotels.length + '</span></button>';
    brands.forEach(function (brand) {
      html += '<button type="button" class="chip' + (state.brand === brand ? ' active' : '') + '" data-brand="' + escapeHtml(brand) + '">' + escapeHtml(brand) + ' <span class="chip-num">' + counts[brand] + '</span></button>';
    });
    el.brandChips.innerHTML = html;
  }

  function renderList(list) {
    el.listCount.textContent = list.length;
    el.empty.hidden = list.length > 0;
    if (!list.length) {
      el.list.innerHTML = '';
      return;
    }
    var html = '';
    list.forEach(function (h) {
      var active = state.selected && state.selected._id === h._id;
      html += '<div class="hotel-item' + (active ? ' active' : '') + '" role="listitem" tabindex="0" data-id="' + h._id + '">' +
        '<h3>' + escapeHtml(h.name) + '</h3>' +
        '<div class="item-meta"><span class="city-tag">' + escapeHtml(h.city) + '</span>' +
        (h.brand ? '<span>' + escapeHtml(h.brand) + '</span>' : '') +
        (h.openDate ? '<span>开业：' + escapeHtml(h.openDate) + '</span>' : '') +
        (h.stayed ? '<span class="stayed-tag">住过</span>' : '') + '</div>' +
        '<p class="item-address">' + escapeHtml(h.address || '') + '</p>' +
        '</div>';
    });
    el.list.innerHTML = html;
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function buildTooltip() {
    return {
      trigger: 'item',
      confine: true,
      backgroundColor: 'rgba(15,37,64,.94)',
      borderWidth: 0,
      padding: [10, 13],
      textStyle: { color: '#fff', fontSize: 12 },
      formatter: function (p) {
        var h = p.data && p.data.hotel;
        if (!h) return '';
        var star = h.isHome ? '<span style="color:#ff5b5b">★</span>' : '★';
        return '<div style="font-weight:600;font-size:13px;margin-bottom:5px">' + star + ' ' + escapeHtml(h.name) + '</div>' +
          '<div style="color:#c9d6e5">' + escapeHtml(h.city) + (h.district ? ' · ' + escapeHtml(h.district) : '') + '</div>' +
          '<div style="color:#a9bbd0;margin-top:3px">' + escapeHtml(h.address || '') + '</div>' +
          (h.stayed ? '<div style="color:#c9d6e5;margin-top:3px">已住过</div>' : '');
      }
    };
  }

  function initChart() {
    if (!window.echarts || !geoJson || !districtGeoJson) {
      el.map.innerHTML = '<div style="padding:40px;color:#9aa8b8;text-align:center">地图资源加载失败，请检查 vendor 与 js 目录。</div>';
      return;
    }
    echarts.registerMap('jiangsu', geoJson);
    echarts.registerMap('jiangsuDistricts', districtGeoJson);
    state.chart = echarts.init(el.map);
    state.chart.setOption({
      backgroundColor: 'transparent',
      tooltip: buildTooltip(),
      geo: {
        map: 'jiangsuDistricts',
        roam: true,
        zoom: 1.22,
        center: [120.62, 31.74],
        scaleLimit: { min: 1, max: 12 },
        itemStyle: { areaColor: '#e9f1f8', borderColor: '#a9c4dc', borderWidth: 0.8 },
        label: {
          show: true,
          color: '#71879d',
          fontSize: 10,
          formatter: function (p) { return p.name.replace(/[市区县]$/, ''); }
        },
        emphasis: {
          itemStyle: { areaColor: '#d5e6f5', borderColor: '#6f9bc4' },
          label: { show: true, color: '#1f3c5c', fontWeight: 'bold' }
        },
        select: { disabled: true }
      },
      series: [makeScatterSeries([]), makeRippleSeries(), makeHomeSeries(), makeCityBorderSeries(), makeCityLabelSeries()]
    });

    state.chart.on('click', function (p) {
      if (p.data && p.data.hotel) selectHotel(p.data.hotel, false);
    });
    window.addEventListener('resize', function () { state.chart.resize(); });
  }

  function hotelDataItem(h) {
    return {
      name: h.name,
      value: [h.lng, h.lat, 1],
      hotel: h,
      itemStyle: {
        color: h.stayed ? '#c9a227' : '#8f98a3',
        shadowColor: h.stayed ? 'rgba(160,120,20,.45)' : 'rgba(110,120,130,.4)'
      },
      emphasis: { itemStyle: { color: h.stayed ? '#8c6a10' : '#6d7681' } }
    };
  }

  function makeScatterSeries(list) {
    return {
      name: '五星级酒店',
      type: 'scatter',
      coordinateSystem: 'geo',
      symbol: STAR_PATH,
      symbolSize: 13,
      symbolOffset: [0, '-35%'],
      data: list.map(hotelDataItem),
      itemStyle: {
        color: '#8f98a3',
        opacity: 0.92,
        shadowBlur: 6,
        shadowColor: 'rgba(110,120,130,.4)'
      },
      emphasis: {
        scale: 1.7,
        itemStyle: { color: '#6d7681', shadowBlur: 12, shadowColor: 'rgba(90,100,110,.55)' }
      },
      z: 5
    };
  }

  function makeRippleSeries() {
    return {
      name: '已选酒店',
      type: 'effectScatter',
      coordinateSystem: 'geo',
      symbol: STAR_PATH,
      symbolSize: 20,
      symbolOffset: [0, '-35%'],
      data: [],
      rippleEffect: { scale: 3, brushType: 'stroke', period: 3 },
      itemStyle: { color: '#d9453f' },
      z: 6
    };
  }

  function makeHomeSeries() {
    return {
      name: '我家',
      type: 'scatter',
      coordinateSystem: 'geo',
      symbol: STAR_PATH,
      symbolSize: 22,
      symbolOffset: [0, '-35%'],
      data: home ? [{ name: home.name, value: [home.lng, home.lat, 1], hotel: home, isHome: true }] : [],
      itemStyle: {
        color: '#e03131',
        borderColor: '#ffffff',
        borderWidth: 1.5,
        shadowBlur: 10,
        shadowColor: 'rgba(224,49,49,.55)'
      },
      emphasis: { scale: 1.4, itemStyle: { color: '#c92a2a' } },
      z: 7
    };
  }

  function buildCityBorders() {
    var lines = [];
    if (!geoJson || !geoJson.features) return lines;
    geoJson.features.forEach(function (f) {
      var g = f.geometry;
      if (!g) return;
      var polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
      polys.forEach(function (poly) {
        poly.forEach(function (ring) {
          if (ring.length > 2) lines.push({ coords: ring });
        });
      });
    });
    return lines;
  }

  function makeCityBorderSeries() {
    return {
      name: '城市边界',
      type: 'lines',
      coordinateSystem: 'geo',
      polyline: true,
      silent: true,
      tooltip: { show: false },
      lineStyle: { color: '#5b83ad', width: 1.8, opacity: 0.95 },
      data: buildCityBorders(),
      z: 3
    };
  }

  function makeCityLabelSeries() {
    var data = [];
    if (geoJson && geoJson.features) {
      geoJson.features.forEach(function (f) {
        var p = f.properties || {};
        var c = p.centroid || p.center;
        if (c) data.push({ name: String(p.name || '').replace(/市$/, ''), value: [c[0], c[1]] });
      });
    }
    return {
      name: '城市名称',
      type: 'scatter',
      coordinateSystem: 'geo',
      symbol: 'circle',
      symbolSize: 1,
      itemStyle: { color: 'rgba(0,0,0,0)' },
      data: data,
      label: {
        show: true,
        position: 'top',
        distance: 4,
        formatter: '{b}',
        color: '#1f3c5c',
        fontWeight: 'bold',
        fontSize: 13,
        backgroundColor: 'rgba(255,255,255,.72)',
        padding: [2, 4],
        borderRadius: 3
      },
      silent: true,
      tooltip: { show: false },
      z: 4
    };
  }

  function updateMap(list) {
    if (!state.chart) return;
    var selectedData = [];
    if (state.selected && !state.selected.isHome) {
      selectedData = [{ name: state.selected.name, value: [state.selected.lng, state.selected.lat, 1], hotel: state.selected }];
    }
    state.chart.setOption({
      series: [
        { data: list.map(hotelDataItem) },
        { data: selectedData },
        {},
        {},
        {}
      ]
    });
  }

  function focusCity(city) {
    if (!state.chart) return;
    var c = state.cityCenters[city];
    if (c) {
      state.chart.setOption({ geo: { center: c, zoom: 5 } });
    } else {
      state.chart.setOption({ geo: { center: [120.62, 31.74], zoom: 1.22 } });
    }
  }

  function resetMap() {
    if (!state.chart) return;
    state.chart.setOption({ geo: { center: [120.62, 31.74], zoom: 1.22 } });
  }

  function selectHotel(hotel, fromMap) {
    state.selected = hotel;
    var list = filteredHotels();
    renderList(list);
    updateMap(list);

    el.detail.hidden = false;
    el.detailStar.textContent = hotel.isHome ? '我家' : '★★★★★';
    el.detailName.textContent = hotel.name;
    el.detailCity.textContent = hotel.city + (hotel.district ? ' · ' + hotel.district : '');
    el.detailAddress.textContent = hotel.address || '暂无地址信息';
   
    el.detailOpenDate.textContent = hotel.isHome ? '' : '开业：' + (hotel.openDate || '未填写');
    el.detailStayed.textContent = hotel.isHome ? '' : (hotel.stayed ? '住过' : '未住过');
    el.detailStayed.className = hotel.stayed && !hotel.isHome ? 'stayed-yes' : '';
    el.detailSource.textContent = hotel.source ? '品牌：' + hotel.source : '';
    el.detailNav.href = 'https://uri.amap.com/marker?position=' + hotel.lng + ',' + hotel.lat + '&name=' + encodeURIComponent(hotel.name) + '&src=jiangsu-hotels-map&coordinate=gaode&callnative=0';

    if (!fromMap && state.chart) {
      state.chart.setOption({ geo: { center: [hotel.lng, hotel.lat], zoom: 6 } });
    }
    var item = el.list.querySelector('[data-id="' + hotel._id + '"]');
    if (item) item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function clearSelection() {
    state.selected = null;
    el.detail.hidden = true;
    renderList(filteredHotels());
    if (state.chart) state.chart.setOption({ series: [{}, { data: [] }, {}, {}, {}] });
  }

  function applyFilter() {
    var list = filteredHotels();
    if (state.selected && list.indexOf(state.selected) === -1) state.selected = null;
    renderChips();
    renderBrandChips();
    renderList(list);
    updateMap(list);
    if (state.selected) {
      // keep detail panel in sync
    } else {
      el.detail.hidden = true;
    }
  }

  function bindEvents() {
    el.sort.addEventListener('change', function () {
      state.sort = el.sort.value;
      applyFilter();
    });

    el.chips.addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn) return;
      state.city = btn.getAttribute('data-city');
      state.selected = null;
      el.detail.hidden = true;
      applyFilter();
      if (state.city === '全部') resetMap(); else focusCity(state.city);
    });

    el.resetCity.addEventListener('click', function () {
      state.city = '全部';
      state.selected = null;
      el.detail.hidden = true;
      applyFilter();
      resetMap();
    });

    el.brandChips.addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn) return;
      state.brand = btn.getAttribute('data-brand');
      state.selected = null;
      el.detail.hidden = true;
      applyFilter();
    });

    el.resetBrand.addEventListener('click', function () {
      state.brand = '全部';
      state.selected = null;
      el.detail.hidden = true;
      applyFilter();
    });

    el.list.addEventListener('click', function (e) {
      var item = e.target.closest('.hotel-item');
      if (!item) return;
      var id = Number(item.getAttribute('data-id'));
      var hotel = hotels.filter(function (h) { return h._id === id; })[0];
      if (hotel) selectHotel(hotel, false);
    });

    el.list.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var item = e.target.closest('.hotel-item');
      if (!item) return;
      e.preventDefault();
      item.click();
    });

    el.closeDetail.addEventListener('click', function () { clearSelection(); });
    document.getElementById('zoomIn').addEventListener('click', function () {
      if (state.chart) state.chart.setOption({ geo: { zoom: Math.min((state.chart.getOption().geo[0].zoom || 1) * 1.4, 12) } });
    });
    document.getElementById('zoomOut').addEventListener('click', function () {
      if (state.chart) state.chart.setOption({ geo: { zoom: Math.max((state.chart.getOption().geo[0].zoom || 1) / 1.4, 1) } });
    });
    document.getElementById('resetMap').addEventListener('click', function () {
      resetMap();
      clearSelection();
    });
  }

  function init() {
    prepareData();
    renderChips();
    renderBrandChips();
    renderList(filteredHotels());
    initChart();
    updateMap(filteredHotels());
    bindEvents();
  }

  init();
})();
