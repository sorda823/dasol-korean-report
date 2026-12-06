/* ============================================================
   하루쌤 한국어 (HARU KOREAN) · 학생 성장 리포트 포털
   데이터는 data/students.js 에서 읽습니다. 이 파일은 건드리지 않아도 됩니다.
   ============================================================ */
(function () {
  'use strict';

  var DATA = window.PORTAL_DATA || {};
  var STUDENTS = DATA.students || {};
  var SKILLS = DATA.skills || [];
  var LEVELS = DATA.levels || [];
  /* 레벨 단계 수(현재 9단계). 게이지 분모·표기 모두 여기서 계산한다. */
  var LEVEL_MAX = LEVELS.length || 5;

  var loginView = document.getElementById('loginView');
  var reportView = document.getElementById('reportView');
  var loginForm = document.getElementById('loginForm');
  var codeInput = document.getElementById('codeInput');
  var codeError = document.getElementById('codeError');
  var tabsEl = document.getElementById('tabs');
  var profileEl = document.getElementById('profile');
  var printMeta = document.getElementById('printMeta');
  var miniLabel = document.getElementById('miniLabel');
  var current = null;
  var attempts = 0;

  var ARROW = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path d="M5 12h13M13 6l6 6-6 6" stroke="#8B6CF6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------------- helpers ---------------- */

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function ko(obj) { return obj && obj.ko ? obj.ko : ''; }
  function en(obj) { return obj && obj.en ? obj.en : ''; }

  function normalize(raw) {
    return String(raw || '').toUpperCase().replace(/[\s\-–—_.]/g, '');
  }

  function fmtDate(d) {
    if (!d) return '';
    var p = String(d).split('-');
    return p.length === 3 ? p[0] + '.' + p[1] + '.' + p[2] : d;
  }

  function monthLabel(d) {
    if (!d) return '';
    var p = String(d).split('-');
    return Number(p[1]) + '월';
  }

  function levelName(n) {
    for (var i = 0; i < LEVELS.length; i++) {
      if (Number(LEVELS[i].level) === Number(n)) return LEVELS[i];
    }
    if (n == null || n === '') return { level: n, ko: 'Lv.', en: 'Lv.' };
    return { level: n, ko: 'Lv.' + n, en: 'Lv.' + n };
  }

  /* 그 리포트의 점수를 잰 단계.
     리포트에 level 이 있으면 그 단계, 승급 기록(levelUp)이 있으면 승급 후 단계,
     둘 다 없으면 학생의 현재 레벨(s.level)을 쓴다. */
  function stageOf(s, obj) {
    if (obj && obj.level != null && obj.level !== '') return levelName(obj.level);
    if (obj && obj.levelUp && obj.levelUp.to != null && obj.levelUp.to !== '') {
      return levelName(obj.levelUp.to);
    }
    return levelName(s.level);
  }

  function stageBadge(lv) {
    if (!lv) return '';
    return '' +
      '<div class="stage-row">' +
      '  <span class="stage-badge" title="이 리포트의 다섯 영역 점수는 ' + esc(lv.ko) + ' 단계 기준으로 잰 값이에요">' +
      '    <i class="sb-dot" aria-hidden="true"></i><b>' + esc(lv.ko) + '</b> 기준 숙달도<em>Stage Mastery</em>' +
      '  </span>' +
      '</div>';
  }

  function levelUpKo(lu, key, keyKo) {
    if (!lu) return '';
    if (lu[keyKo]) return String(lu[keyKo]);
    if (lu[key] != null && lu[key] !== '') return levelName(lu[key]).ko;
    return '';
  }

  function levelUpBanner(obj, hint) {
    var lu = obj && obj.levelUp;
    if (!lu) return '';
    var from = levelUpKo(lu, 'from', 'fromKo');
    var to = levelUpKo(lu, 'to', 'toKo');
    if (!from && !to) return '';
    return '' +
      '<div class="levelup" role="status">' +
      '  <span class="lu-ic" aria-hidden="true">🎉</span>' +
      '  <div class="lu-t">' +
      '    <b>승급 완료!' +
      (from ? '<span class="lu-lv">' + esc(from) + '</span>' : '') +
      (from && to ? '<span class="lu-arw" aria-hidden="true">→</span>' : '') +
      (to ? '<span class="lu-lv now">' + esc(to) + '</span>' : '') +
      '    </b>' +
      '    <p>' + esc(hint || '새 단계 기준으로 다시 측정했어요. 점수가 지난 리포트와 달라 보여도, 전부 새 기준 위에서 잰 값이에요.') + '</p>' +
      '  </div>' +
      '  <span class="lu-chip">Level up</span>' +
      '</div>';
  }

  function yearsOf(list) {
    var years = list.filter(Boolean).map(function (d) { return String(d).slice(0, 4); });
    return years.length ? years[0] : '';
  }

  function monthsSince(start, end) {
    if (!start) return 1;
    var a = String(start).split('-');
    var b = String(end || DATA.updatedAt || start).split('-');
    var m = (Number(b[0]) - Number(a[0])) * 12 + (Number(b[1]) - Number(a[1]));
    return Math.max(1, m);
  }

  function initials(s) {
    var name = s && s.name ? s.name.en : '';
    var parts = String(name || '').trim().split(/\s+/).filter(function (p) { return p; });
    if (parts.length) {
      return parts.slice(0, 2).map(function (p) { return p.charAt(0); }).join('').toUpperCase();
    }
    return String((s && s.name && s.name.ko) || (s && s.code) || '').charAt(0);
  }

  function avgOf(values) {
    if (!values.length) return '0.0';
    var total = 0;
    values.forEach(function (v) { total += Number(v) || 0; });
    return (total / values.length).toFixed(1);
  }

  /* ---------------- radar chart ---------------- */

  var RADAR = { W: 420, H: 344, cx: 210, cy: 168, R: 94 };

  function polar(r, deg) {
    var a = (deg * Math.PI) / 180;
    return [RADAR.cx + r * Math.cos(a), RADAR.cy + r * Math.sin(a)];
  }

  function pointsAttr(values) {
    return values.map(function (v, i) {
      var p = polar((RADAR.R * Math.max(0, Math.min(5, v))) / 5, i * 72 - 90);
      return p[0].toFixed(1) + ',' + p[1].toFixed(1);
    }).join(' ');
  }

  function radarSVG(after, before, opts) {
    opts = opts || {};
    var uid = opts.uid || 'r';
    var angles = SKILLS.map(function (_, i) { return i * 72 - 90; });
    var out = [];
    var afterVals = SKILLS.map(function (s) { return Number(after[s.key] || 0); });
    var beforeVals = before ? SKILLS.map(function (s) { return Number(before[s.key] || 0); }) : null;

    out.push('<svg viewBox="0 18 420 300" role="img" aria-label="' +
      esc('5개 영역 레이더 차트. ' + SKILLS.map(function (s, i) {
        return s.ko + ' ' + afterVals[i] + '점';
      }).join(', ')) + '">');

    out.push('<defs>' +
      '<linearGradient id="rf-' + uid + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#8B6CF6" stop-opacity=".30"/>' +
      '<stop offset="100%" stop-color="#7DD3FC" stop-opacity=".12"/></linearGradient>' +
      '<linearGradient id="rs-' + uid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#9B7BF8"/><stop offset="100%" stop-color="#5B8DEF"/></linearGradient>' +
      '</defs>');

    // rings
    for (var ring = 5; ring >= 1; ring--) {
      var ringPts = angles.map(function (deg) {
        var p = polar((RADAR.R * ring) / 5, deg);
        return p[0].toFixed(1) + ',' + p[1].toFixed(1);
      }).join(' ');
      out.push('<polygon points="' + ringPts + '" fill="' + (ring === 5 ? 'rgba(255,255,255,.34)' : 'none') +
        '" stroke="rgba(124,102,180,.16)" stroke-width="1"/>');
    }

    // axes
    angles.forEach(function (deg) {
      var p = polar(RADAR.R, deg);
      out.push('<line x1="' + RADAR.cx + '" y1="' + RADAR.cy + '" x2="' + p[0].toFixed(1) +
        '" y2="' + p[1].toFixed(1) + '" stroke="rgba(124,102,180,.13)" stroke-width="1"/>');
    });

    // before polygon
    if (beforeVals) {
      out.push('<polygon points="' + pointsAttr(beforeVals) + '" fill="rgba(167,139,250,.12)" ' +
        'stroke="#B9A8E8" stroke-width="1.6" stroke-dasharray="4 3" stroke-linejoin="round"/>');
    }

    // after polygon
    out.push('<polygon points="' + pointsAttr(afterVals) + '" fill="url(#rf-' + uid + ')" ' +
      'stroke="url(#rs-' + uid + ')" stroke-width="2.4" stroke-linejoin="round"/>');

    // dots
    afterVals.forEach(function (v, i) {
      var p = polar((RADAR.R * v) / 5, angles[i]);
      out.push('<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) +
        '" r="4" fill="#fff" stroke="#8B6CF6" stroke-width="2.4"/>');
    });

    // labels
    SKILLS.forEach(function (s, i) {
      var p = polar(RADAR.R + 30, angles[i]);
      var anchor = p[0] > RADAR.cx + 8 ? 'start' : (p[0] < RADAR.cx - 8 ? 'end' : 'middle');
      var isTop = p[1] < RADAR.cy - 60;
      var baseY = isTop ? p[1] - 6 : p[1] + 5;
      out.push('<text x="' + p[0].toFixed(1) + '" y="' + baseY.toFixed(1) + '" text-anchor="' + anchor +
        '" font-family="Pretendard, Apple SD Gothic Neo, Noto Sans KR, sans-serif" font-size="12.5" ' +
        'font-weight="700" fill="#4A4168">' + esc(s.ko) + '</text>');
      out.push('<text x="' + p[0].toFixed(1) + '" y="' + (baseY + 11.5).toFixed(1) + '" text-anchor="' + anchor +
        '" font-family="Pretendard, Apple SD Gothic Neo, Noto Sans KR, sans-serif" font-size="8" ' +
        'font-weight="700" letter-spacing=".8" fill="#A79FC0">' + esc(s.en.toUpperCase()) + '</text>');
    });

    out.push('</svg>');
    return out.join('');
  }

  function radarCard(opts) {
    var after = opts.after || {};
    var before = opts.before || null;
    var avg = avgOf(SKILLS.map(function (s) { return Number(after[s.key] || 0); }));

    return '' +
      '<div class="card radar">' +
      (opts.stage ? stageBadge(opts.stage) : '') +
      '  <div class="radar-head"><h3>' + esc(opts.titleKo || '오각형 진단') + '</h3>' +
      '    <span>' + esc(opts.titleEn || 'Five core skills') + '</span></div>' +
      '  <div class="radar-body">' + radarSVG(after, before, { uid: opts.uid }) + '</div>' +
      '  <div class="radar-legend">' +
      (before ? '<span><i class="before"></i>' + esc(opts.beforeLabel || '첫 수업') + '</span>' : '') +
      '    <span><i class="after"></i>' + esc(opts.afterLabel || '현재') + '</span>' +
      '  </div>' +
      (opts.summary ? '  <div class="radar-summary"><span class="k">Summary</span><p>' + esc(ko(opts.summary)) +
        (en(opts.summary) ? '<span class="en">' + esc(en(opts.summary)) + '</span>' : '') + '</p></div>' : '') +
      '  <div class="radar-foot">' +
      '    <div class="l"><b>Average</b>' + esc(opts.footLabel || '5개 영역 평균') + '</div>' +
      '    <div class="r">' + avg + '<small> / 5</small></div>' +
      '  </div>' +
      '</div>';
  }

  /* ---------------- skill bars ---------------- */

  function barRow(sk, opts) {
    var after = Number((opts.after || {})[sk.key] || 0);
    var before = opts.before ? Number(opts.before[sk.key] || 0) : null;
    var pct = Math.max(0, Math.min(100, (after / 5) * 100));
    var note = opts.notes ? opts.notes[sk.key] : null;
    var diff = before === null ? 0 : Math.round((after - before) * 10) / 10;
    /* 카드 안에 소수 점수가 하나라도 있으면 전부 한 자리로 맞춰 쓴다. (예: 4 → 4.0) */
    var dec = opts.decimals || 0;
    var afterTxt = dec ? after.toFixed(dec) : String(after);

    return '' +
      '<div class="bar-row">' +
      '  <div class="bar-lb"><b>' + esc(sk.ko) + '</b><span>' + esc(sk.en) + '</span></div>' +
      '  <div class="bar-track">' +
      (before !== null ? '<span class="bar-was" style="left:' + ((before / 5) * 100).toFixed(1) + '%"></span>' : '') +
      '    <span class="bar-fill" style="width:' + pct.toFixed(1) + '%"></span>' +
      '    <span class="bar-knob" style="left:' + pct.toFixed(1) + '%"></span>' +
      '  </div>' +
      '  <div class="bar-score"><b>' + afterTxt + '</b><i>/5</i>' +
      (diff > 0 ? '<span class="delta">+' + diff + '</span>' : '') +
      '  </div>' +
      (note ? '  <p class="bar-note">' + esc(ko(note)) +
        (en(note) ? '<span class="en">' + esc(en(note)) + '</span>' : '') + '</p>' : '') +
      '</div>';
  }

  function barsCard(opts) {
    var values = SKILLS.map(function (sk) { return Number((opts.after || {})[sk.key] || 0); });
    var dec = values.some(function (v) { return v % 1 !== 0; }) ? 1 : 0;
    var rows = SKILLS.map(function (sk) {
      return barRow(sk, { after: opts.after, before: opts.before, notes: opts.notes, decimals: dec });
    }).join('');

    var avg = avgOf(values);
    var footTitle, footText, chip;

    if (opts.before) {
      var diffs = SKILLS.map(function (sk) {
        var d = Number((opts.after || {})[sk.key] || 0) - Number(opts.before[sk.key] || 0);
        return Math.round(d * 10) / 10;
      });
      var maxDiff = Math.max.apply(null, diffs);
      var topNames = SKILLS.filter(function (sk, i) { return diffs[i] === maxDiff; })
        .map(function (sk) { return sk.ko; }).join(' · ');
      var avgDiff = diffs.reduce(function (a, b) { return a + b; }, 0) / (diffs.length || 1);
      footTitle = maxDiff > 0 ? '가장 크게 오른 영역' : '이번 분기 기록';
      footText = maxDiff > 0 ? topNames + ' +' + maxDiff + '점' : '다섯 영역이 같은 점수로 이어졌어요.';
      chip = '평균 ' + (avgDiff > 0 ? '+' : '') + avgDiff.toFixed(1);
    } else {
      var maxScore = Math.max.apply(null, values);
      var bestNames = SKILLS.filter(function (sk) { return Number((opts.after || {})[sk.key] || 0) === maxScore; })
        .map(function (sk) { return sk.ko; }).join(' · ');
      footTitle = '가장 단단한 영역';
      footText = bestNames + ' ' + maxScore + '점';
      chip = '평균 ' + avg;
    }

    return '' +
      '<div class="card bars">' +
      (opts.stage ? stageBadge(opts.stage) : '') +
      '  <div class="bars-head">' +
      '    <div class="legend">' +
      (opts.before ? '<span class="lg"><i class="sw now"></i>지금</span>' +
        '<span class="lg"><i class="sw was"></i>' + esc(opts.beforeLabel || '이전') + '</span>' : '') +
      '      <span class="lg"><b class="avg">' + esc(chip) + '</b></span>' +
      '    </div>' +
      '    <span class="bars-scale">' + esc(opts.scale || '1점 · 아직 낯섦 — 5점 · 자연스러움') + '</span>' +
      '  </div>' +
      rows +
      '  <div class="bars-foot">' +
      '    <span class="bf-ic"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M4 17l6-6 4 4 6-7" stroke="#8B6CF6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M15 8h5v5" stroke="#8B6CF6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
      '    <div class="bf-t"><b>' + esc(footTitle) + '</b><p>' + esc(footText) + '</p></div>' +
      '    <span class="bf-chip">' + esc(chip) + '</span>' +
      '  </div>' +
      '</div>';
  }

  /* ---------------- profile ---------------- */

  function renderProfile(s) {
    var lv = levelName(s.level);
    var months = monthsSince(s.startedAt, DATA.updatedAt);
    /* 수업 기간 표기 — 기본은 개월 수. 학생 데이터에 period 가 있으면 그 값을 쓴다.
       period: { value: "2", label: { ko: "일", en: "days" } } */
    var period = s.period && s.period.value
      ? { value: String(s.period.value), label: ko(s.period.label) || '개월' }
      : { value: String(months), label: '개월' };
    var koName = ko(s.name) || s.name.en || s.code;

    profileEl.innerHTML = '' +
      '<div class="hero-top">' +
      '  <span class="pill"><span class="dot" aria-hidden="true"></span>Student report · ' +
        esc(yearsOf([s.startedAt, DATA.updatedAt])) + '</span>' +
      '  <span class="upd">업데이트 ' + esc(fmtDate(DATA.updatedAt)) + '</span>' +
      '</div>' +
      '<h1 class="student-name">안녕하세요, <span class="grad-txt">' + esc(koName) + '</span> 님' +
        (s.name.en ? '<span class="ko">' + esc(s.name.en) + '</span>' : '') + '</h1>' +
      '<p class="hero-sub"><b>' + esc(period.value + period.label) + '</b> 동안 <b>' + esc(s.totalLessons) + '번</b>의 수업을 함께했어요. ' +
        '지금은 <b>' + esc(lv.ko) + ' · Lv.' + esc(s.level) + '</b> 단계입니다.</p>' +
      '<div class="profile-row">' +
      '  <span class="avatar" aria-hidden="true"><i>' + esc(initials(s)) + '</i></span>' +
      '  <div class="profile-id">' +
      '    <div class="p-tags">' +
      (ko(s.goal) ? '<span class="tag">' + esc(ko(s.goal)) + '</span>' : '') +
      (ko(s.native) ? '<span class="tag">' + esc(ko(s.native)) + '</span>' : '') +
      (ko(s.lessonFormat) ? '<span class="tag">' + esc(ko(s.lessonFormat)) + '</span>' : '') +
      '    </div>' +
      '    <div class="level-gauge" role="img" aria-label="레벨 ' + esc(s.level) + ' / ' + LEVEL_MAX + '">' +
      '      <span class="gauge-track"><i style="width:' + ((Number(s.level) / LEVEL_MAX) * 100).toFixed(0) + '%"></i></span>' +
      '      <span class="gauge-label">Lv.' + esc(s.level) + ' ' + esc(lv.ko) + ' <em>/ ' + LEVEL_MAX + '</em></span>' +
      '    </div>' +
      '  </div>' +
      '  <div class="p-stats">' +
      '    <div class="p-stat"><b>' + esc(s.totalLessons) + '</b><span>수업</span></div>' +
      '    <div class="p-stat"><b>' + esc(s.level) + '</b><span>레벨</span></div>' +
      '    <div class="p-stat"><b>' + esc(period.value) + '</b><span>' + esc(period.label) + '</span></div>' +
      '  </div>' +
      '</div>' +
      '<div class="profile-meta">' +
      '  <span>시작 <b>' + esc(fmtDate(s.startedAt)) + '</b></span>' +
      '  <span>담당 <b>' + esc(ko(s.teacher)) + '</b></span>' +
      '  <span>수업 <b>' + esc(ko(s.lessonFormat)) + '</b></span>' +
      '</div>';
  }

  /* ---------------- tab shell ---------------- */

  var TABS = [
    { id: 'diagnostic', num: '01', ko: '첫 수업 진단', en: 'Diagnostic' },
    { id: 'monthly', num: '02', ko: '한 달 리포트', en: 'Monthly' },
    { id: 'quarterly', num: '03', ko: '분기 리포트', en: 'Quarterly' }
  ];

  function renderTabs() {
    tabsEl.innerHTML = TABS.map(function (t) {
      return '<button class="tab" type="button" role="tab" id="tab-' + t.id + '" data-tab="' + t.id +
        '" aria-controls="panel-' + t.id + '" aria-selected="false" tabindex="-1">' +
        '<span class="num">' + t.num + '</span>' +
        '<span class="ko">' + t.ko + '</span>' +
        '<span class="en">' + t.en + '</span>' +
        '</button>';
    }).join('');
  }

  function selectTab(id, focus) {
    var buttons = tabsEl.querySelectorAll('.tab');
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute('data-tab') === id;
      buttons[i].setAttribute('aria-selected', on ? 'true' : 'false');
      buttons[i].tabIndex = on ? 0 : -1;
      if (on && focus) buttons[i].focus();
    }
    TABS.forEach(function (t) {
      var panel = document.getElementById('panel-' + t.id);
      if (panel) {
        panel.hidden = t.id !== id;
        panel.classList.toggle('is-current', t.id === id);
      }
    });
  }

  /* ---------------- report heads ---------------- */

  function repHead(num, titleKo, titleEn, meta) {
    return '' +
      '<div class="rep-head">' +
      '  <div>' +
      '    <p class="rep-kicker"><b>' + num + '</b> · ' + esc(titleEn.toUpperCase()) + ' report</p>' +
      '    <h2>' + esc(titleKo) + ' <em>' + esc(titleEn) + '</em></h2>' +
      '  </div>' +
      '  <div class="rep-when"><b>' + esc(meta.session) + '</b>' + esc(meta.date) + '</div>' +
      '</div>';
  }

  function pendingPanel(num, titleKo, bodyKo, bodyEn) {
    return '' +
      '<div class="pending">' +
      '  <div class="mark">' + num + '</div>' +
      '  <h3>' + esc(titleKo) + '</h3>' +
      '  <p>' + esc(bodyKo) + '<span class="en">' + esc(bodyEn) + '</span></p>' +
      '</div>';
  }

  /* ---------------- diagnostic: first-lesson impact ---------------- */

  /* 학습 타입 & 핵심 병목 처방 카드.
     diagnosisHeadline 이 없으면 summary 한 줄로 자연스럽게 대신하고(레이더 카드의
     요약은 중복되지 않게 숨김), 둘 다 없으면 카드 자체를 그리지 않는다. */
  function diagHero(d) {
    var h = d.diagnosisHeadline || {};
    var type = h.learnerType;
    var bn = h.bottleneck;
    var rx = h.prescription;
    var hasH = !!(ko(type) || en(type) || ko(bn) || en(bn) || ko(rx) || en(rx));

    if (!hasH) {
      if (!ko(d.summary) && !en(d.summary)) return { html: '', usedSummary: false };
      return {
        usedSummary: true,
        html: '' +
          '<section class="card dxhero is-fallback" aria-label="첫 수업 진단 요약">' +
          '  <p class="dxhero-k"><span class="dx-dot" aria-hidden="true"></span>Diagnosis · 첫 수업 한 줄 진단</p>' +
          '  <p class="dxhero-lead">' + esc(ko(d.summary)) + '</p>' +
          (en(d.summary) ? '  <p class="dxhero-lead en">' + esc(en(d.summary)) + '</p>' : '') +
          '</section>'
      };
    }

    var cells = '';
    if (ko(bn) || en(bn)) {
      cells += '' +
        '<div class="dxcell is-bn">' +
        '  <p class="dxlab">핵심 병목 <em>Bottleneck</em></p>' +
        (ko(bn) ? '<p class="dxcell-t">' + esc(ko(bn)) + '</p>' : '') +
        (en(bn) ? '<p class="dxcell-en">' + esc(en(bn)) + '</p>' : '') +
        '</div>';
    }
    if (ko(rx) || en(rx)) {
      cells += '' +
        '<div class="dxcell is-rx">' +
        '  <p class="dxlab">처방 <em>Prescription</em></p>' +
        (ko(rx) ? '<p class="dxcell-t">' + esc(ko(rx)) + '</p>' : '') +
        (en(rx) ? '<p class="dxcell-en">' + esc(en(rx)) + '</p>' : '') +
        '</div>';
    }

    return {
      usedSummary: false,
      html: '' +
        '<section class="card dxhero" aria-label="학습 타입과 핵심 병목">' +
        (ko(type) || en(type)
          ? '  <div class="dxhero-head">' +
            '    <p class="dxhero-k"><span class="dx-dot" aria-hidden="true"></span>Learning type · 학습 타입</p>' +
            (ko(type) ? '    <h3 class="dxhero-type">' + esc(ko(type)) + '</h3>' : '') +
            (en(type) ? '    <p class="dxhero-type-en">' + esc(en(type)) + '</p>' : '') +
            '  </div>'
          : '') +
        (cells ? '  <div class="dxhero-grid' + (cells.indexOf('is-bn') < 0 || cells.indexOf('is-rx') < 0 ? ' is-single' : '') + '">' + cells + '</div>' : '') +
        '</section>'
    };
  }

  /* 지금 → 4주 후 → 12주 후 기대 변화 타임라인 */
  function diagRoadmap(road) {
    var items = (road || []).filter(function (r) {
      return r && (ko(r.period) || en(r.period) || ko(r.title) || ko(r.body));
    });
    if (!items.length) return '';

    var rows = items.map(function (r, i) {
      var cls = 'tl-i' + (i === 0 ? ' is-now' : '') +
        (items.length > 1 && i === items.length - 1 ? ' is-goal' : '');
      return '' +
        '<li class="' + cls + '">' +
        '  <p class="tl-when">' + esc(ko(r.period)) +
        (en(r.period) ? '<em>' + esc(en(r.period)) + '</em>' : '') + '</p>' +
        (ko(r.title) ? '  <h4>' + esc(ko(r.title)) + '</h4>' : '') +
        (ko(r.body) ? '  <p>' + esc(ko(r.body)) +
          (en(r.body) ? '<span class="en">' + esc(en(r.body)) + '</span>' : '') + '</p>' : '') +
        '</li>';
    }).join('');

    return '' +
      '<div class="block">' +
      '  <div class="block-head"><h3>지금 → 4주 후 → 12주 후 <em>What changes, and when</em></h3>' +
      '    <p>하루쌤과 배우면 달라지는 것</p></div>' +
      '  <div class="card timeline"><ol class="tl">' + rows + '</ol></div>' +
      '</div>';
  }

  /* 첫 수업 3분 복습 미션 박스 */
  function diagMission(m) {
    if (!m) return '';
    var steps = (m.steps || []).filter(function (st) { return st && (ko(st) || en(st)); })
      .map(function (st) {
        return '<li><span class="mt-chk" aria-hidden="true"></span><span class="mt-st">' + esc(ko(st)) +
          (en(st) ? '<em>' + esc(en(st)) + '</em>' : '') + '</span></li>';
      }).join('');
    if (!ko(m.title) && !ko(m.body) && !steps) return '';

    return '' +
      '<div class="card missiontoday" role="note">' +
      '  <span class="mt-ic" aria-hidden="true"><b>3</b><i>MIN</i></span>' +
      '  <div class="mt-body">' +
      '    <p class="mt-k">Mission · 다음 수업 전까지</p>' +
      (ko(m.title) ? '    <h4>' + esc(ko(m.title)) + '</h4>' : '') +
      (ko(m.body) ? '    <p class="mt-p">' + esc(ko(m.body)) +
        (en(m.body) ? '<span class="en">' + esc(en(m.body)) + '</span>' : '') + '</p>' : '') +
      (steps ? '    <ul class="mt-steps">' + steps + '</ul>' : '') +
      '  </div>' +
      (ko(m.tag) ? '  <span class="mt-tag">' + esc(ko(m.tag)) + '</span>' : '') +
      '</div>';
  }

  /* ---------------- diagnostic ---------------- */

  function renderDiagnostic(s) {
    var panel = document.getElementById('panel-diagnostic');
    var d = s.diagnostic;
    panel.classList.toggle('is-pending', !d);
    if (!d) {
      panel.innerHTML = repHead('01', '첫 수업 진단', 'Diagnostic', { session: '준비 중', date: '' }) +
        pendingPanel('01', '진단 리포트가 아직 없어요',
          '첫 수업이 끝나면 이 자리에 다섯 영역의 진단과 4주 플랜이 열립니다.',
          'The first diagnostic opens here after your first lesson.');
      return;
    }

    var utters = (d.utterances || []).map(function (u) {
      return '' +
        '<article class="fx">' +
        '  <div class="side">' +
        '    <span class="stag"><span class="b"></span>Before · 학생이 한 말</span>' +
        '    <p class="ss">' + esc(u.student) + '</p>' +
        (u.studentEn ? '<p class="se">' + esc(u.studentEn) + '</p>' : '') +
        '  </div>' +
        '  <div class="arw" aria-hidden="true"><span>' + ARROW + '</span></div>' +
        '  <div class="side aft">' +
        '    <span class="stag aft"><span class="b"></span>After · ' + esc(ko(s.teacher)) + ' 교정</span>' +
        '    <p class="ss"><span class="hl">' + esc(u.teacher) + '</span></p>' +
        (u.teacherEn ? '<p class="se">' + esc(u.teacherEn) + '</p>' : '') +
        (u.note ? '<div class="snote"><span class="w">Why</span><p>' + esc(ko(u.note)) +
          (en(u.note) ? '<span class="en">' + esc(en(u.note)) + '</span>' : '') + '</p></div>' : '') +
        '  </div>' +
        '</article>';
    }).join('');

    var hero = diagHero(d);

    var plan = (d.plan || []).map(function (p) {
      return '' +
        '<div class="plan-row">' +
        '  <span class="wk">' + esc(p.week) + '</span>' +
        '  <div><h4>' + esc(ko(p.title)) + (en(p.title) ? '<em>' + esc(en(p.title)) + '</em>' : '') + '</h4>' +
        '  <p>' + esc(ko(p.body)) + (en(p.body) ? '<span class="en">' + esc(en(p.body)) + '</span>' : '') + '</p></div>' +
        '</div>';
    }).join('');

    panel.innerHTML = '' +
      repHead('01', '첫 수업 진단', 'Diagnostic', {
        session: ko(d.session) + ' · ' + en(d.session),
        date: fmtDate(d.date)
      }) +

      hero.html +

      '<div class="block">' +
      '  <div class="block-head"><h3>다섯 영역 진단 <em>Five core skills</em></h3></div>' +
      levelUpBanner(d) +
      '  <div class="split">' +
      barsCard({ after: d.scores, notes: d.comments, stage: stageOf(s, d) }) +
      radarCard({
        after: d.scores, titleKo: '오각형 진단', titleEn: 'Radar', uid: 'diag',
        afterLabel: '진단 점수', footLabel: '5개 영역 평균',
        summary: hero.usedSummary ? null : d.summary,
        stage: stageOf(s, d)
      }) +
      '  </div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>Before &amp; After <em>Your words, corrected</em></h3>' +
      '    <p>수업 중 실제로 하신 말 ' + (d.utterances || []).length + '개</p></div>' +
      '  <div class="fixes glass">' + utters + '</div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>오늘의 강점 <em>What already works</em></h3></div>' +
      '  <div class="strength glass">' +
      '    <span class="badge">Strength · 01</span>' +
      '    <h4>' + esc(ko((d.strength || {}).title)) + '<em>' + esc(en((d.strength || {}).title)) + '</em></h4>' +
      '    <p>' + esc(ko((d.strength || {}).body)) + '</p>' +
      '    <p class="en">' + esc(en((d.strength || {}).body)) + '</p>' +
      '  </div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>4주 맞춤 플랜 <em>Four-week plan</em></h3>' +
      '    <p>첫 4주는 말문을 여는 데 집중합니다</p></div>' +
      '  <div class="plan glass">' + plan + '</div>' +
      '</div>' +

      diagRoadmap(d.roadmap) +
      diagMission(d.firstMission);
  }

  /* ---------------- monthly ---------------- */

  function renderMonthly(s) {
    var panel = document.getElementById('panel-monthly');
    var m = s.monthly;
    panel.classList.toggle('is-pending', !m);
    if (!m) {
      panel.innerHTML = repHead('02', '한 달 리포트', 'Monthly', { session: '준비 중', date: '' }) +
        pendingPanel('02', '한 달 리포트는 아직 준비 중이에요',
          '수업이 한 달쯤 쌓이면 첫 달의 문장 비교와 이번 달 표현이 이 자리에 열립니다.',
          'This opens once a month of lessons is on record — with before-and-after sentences and the month’s expressions.');
      return;
    }

    var stats = (m.stats || []).map(function (st) {
      return '<div class="stat-card glass"><b>' + esc(st.value) + '</b><span>' + esc(ko(st.label)) +
        (en(st.label) ? '<em>' + esc(en(st.label)) + '</em>' : '') + '</span></div>';
    }).join('');

    var beforeMonth = s.diagnostic ? monthLabel(s.diagnostic.date) : '';
    var afterMonth = monthLabel(m.date);
    /* 기간이 짧은 누적 리포트는 m.beforeLabel / m.afterLabel 로 날짜를 직접 적을 수 있다. */
    var beforeTag = m.beforeLabel || beforeMonth;
    var afterTag = m.afterLabel || afterMonth;

    var compares = (m.compare || []).map(function (c) {
      return '' +
        '<article class="fx">' +
        '  <div class="side">' +
        '    <span class="stag"><span class="b"></span>Before' + (beforeTag ? ' · ' + esc(beforeTag) : '') + '</span>' +
        '    <p class="ss">' + esc(c.before) + '</p>' +
        '  </div>' +
        '  <div class="arw" aria-hidden="true"><span>' + ARROW + '</span></div>' +
        '  <div class="side aft">' +
        '    <span class="stag aft"><span class="b"></span>After' + (afterTag ? ' · ' + esc(afterTag) : '') + '</span>' +
        '    <p class="ss"><span class="hl">' + esc(c.after) + '</span></p>' +
        (c.note ? '<div class="snote"><span class="w">Why</span><p>' + esc(ko(c.note)) +
          (en(c.note) ? '<span class="en">' + esc(en(c.note)) + '</span>' : '') + '</p></div>' : '') +
        '  </div>' +
        '</article>';
    }).join('');

    var mastered = (m.mastered || []).map(function (mc) {
      return '' +
        '<div class="m-card glass">' +
        '  <p class="m-expr">' + esc(mc.expression) + '</p>' +
        '  <p class="m-mean">' + esc(ko(mc.meaning)) +
        (en(mc.meaning) ? '<span class="en">' + esc(en(mc.meaning)) + '</span>' : '') + '</p>' +
        (mc.example ? '<p class="m-example">' + esc(mc.example) + '</p>' : '') +
        '</div>';
    }).join('');

    var missions = (m.missions || []).map(function (ms, i) {
      return '' +
        '<div class="mission glass">' +
        '  <span class="no">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
        '  <div><h4>' + esc(ko(ms.title)) + (en(ms.title) ? '<em>' + esc(en(ms.title)) + '</em>' : '') + '</h4>' +
        '  <p>' + esc(ko(ms.body)) + (en(ms.body) ? '<span class="en">' + esc(en(ms.body)) + '</span>' : '') + '</p></div>' +
        '</div>';
    }).join('');

    panel.innerHTML = '' +
      repHead('02', '한 달 리포트', 'Monthly', {
        session: ko(m.session) + ' · ' + en(m.session),
        date: fmtDate(m.date)
      }) +

      levelUpBanner(m, '이번 달부터 새 단계 기준으로 기록해요. 다음 다섯 영역 점수도 새 기준으로 재요.') +

      '<div class="block">' +
      '  <div class="block-head"><h3>이번 달 기록 <em>This month</em></h3></div>' +
      '  <div class="stat-cards">' + stats + '</div>' +
      '</div>' +

      /* monthly 에 scores 가 있으면 진단 점수와 겹쳐 다섯 영역 성장을 보여 준다. */
      (m.scores
        ? '<div class="block">' +
          '  <div class="block-head"><h3>다섯 영역 성장 <em>Five skills, then and now</em></h3>' +
          '    <p>1회차 진단과 같은 기준으로 잰 값</p></div>' +
          '  <div class="split">' +
          barsCard({
            after: m.scores,
            before: s.diagnostic ? s.diagnostic.scores : null,
            beforeLabel: (beforeTag || '첫 수업') + ' 점수',
            stage: stageOf(s, m)
          }) +
          radarCard({
            after: m.scores,
            before: s.diagnostic ? s.diagnostic.scores : null,
            titleKo: '성장 레이더', titleEn: 'Growth', uid: 'month',
            beforeLabel: beforeTag || '첫 수업', afterLabel: afterTag || '지금',
            footLabel: '5개 영역 평균', stage: stageOf(s, m)
          }) +
          '  </div>' +
          '</div>'
        : '') +

      '<div class="block">' +
      '  <div class="block-head"><h3>Before &amp; After <em>' + esc(m.compareHeadEn || 'One month apart') + '</em></h3>' +
      '    <p>' + esc(m.compareNote || '첫 수업의 문장이 한 달 뒤 어떻게 달라졌는지') + '</p></div>' +
      '  <div class="fixes glass">' + compares + '</div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>이번 달 마스터한 표현 <em>Expressions mastered</em></h3>' +
      '    <p>' + (m.mastered || []).length + '개</p></div>' +
      '  <div class="mastered">' + mastered + '</div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>' + esc(ko(m.missionsHead) || '다음 달 미션') + ' <em>' +
        esc(en(m.missionsHead) || 'Next month’s missions') + '</em></h3></div>' +
      '  <div class="missions">' + missions + '</div>' +
      '</div>';
  }

  /* ---------------- quarterly ---------------- */

  function renderQuarterly(s) {
    var panel = document.getElementById('panel-quarterly');
    var q = s.quarterly;
    panel.classList.toggle('is-pending', !q);
    if (!q) {
      panel.innerHTML = repHead('03', '분기 리포트', 'Quarterly', { session: '준비 중', date: '' }) +
        pendingPanel('03', '분기 리포트는 아직 준비 중이에요',
          '세 달의 수업이 쌓이면 첫 수업과 지금을 겹쳐 놓은 성장 그래프가 이 자리에 열립니다.',
          'This opens after three months of lessons, with the first and latest scores overlaid.');
      return;
    }

    var before = s.diagnostic ? s.diagnostic.scores : null;
    var after = q.scores || {};

    var totals = (q.totals || []).map(function (t) {
      return '<div class="total glass"><b>' + esc(t.value) + '</b><span>' + esc(ko(t.label)) +
        (en(t.label) ? '<em>' + esc(en(t.label)) + '</em>' : '') + '</span></div>';
    }).join('');

    var summaryKo = (q.summary && q.summary.ko) || [];
    var summaryEn = (q.summary && q.summary.en) || [];
    var summaryKoHtml = summaryKo.map(function (p, i) {
      return '<p' + (i === 0 ? ' class="lead"' : '') + '>' + esc(p) + '</p>';
    }).join('');
    var summaryEnHtml = summaryEn.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');

    var roadmap = (q.roadmap || []).map(function (r) {
      return '' +
        '<div class="road glass">' +
        '  <p class="p">' + esc(ko(r.period)) + (en(r.period) ? ' · ' + esc(en(r.period)) : '') + '</p>' +
        '  <h4>' + esc(ko(r.title)) + '</h4>' +
        '  <p>' + esc(ko(r.body)) + (en(r.body) ? '<span class="en">' + esc(en(r.body)) + '</span>' : '') + '</p>' +
        '</div>';
    }).join('');

    var beforeLabel = s.diagnostic ? monthLabel(s.diagnostic.date) : '첫 수업';

    panel.innerHTML = '' +
      repHead('03', '분기 리포트', 'Quarterly', {
        session: ko(q.session) + ' · ' + en(q.session),
        date: fmtDate(q.date)
      }) +

      '<div class="block">' +
      '  <div class="block-head"><h3>3개월 성장 <em>Three months, overlaid</em></h3>' +
      '    <p>첫 수업 점수와 지금 점수</p></div>' +
      levelUpBanner(q) +
      '  <div class="split">' +
      barsCard({ after: after, before: before, beforeLabel: beforeLabel + ' 점수', stage: stageOf(s, q) }) +
      radarCard({
        after: after, before: before, titleKo: '성장 레이더', titleEn: 'Growth', uid: 'quart',
        beforeLabel: beforeLabel, afterLabel: '지금', footLabel: '지금 5개 영역 평균',
        stage: stageOf(s, q)
      }) +
      '  </div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>누적 기록 <em>Totals</em></h3></div>' +
      '  <div class="totals">' + totals + '</div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>3개월 요약 <em>The short version</em></h3></div>' +
      '  <div class="summary glass">' + summaryKoHtml +
      (summaryEnHtml ? '<div class="en-block">' + summaryEnHtml + '</div>' : '') +
      '  </div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>다음 분기 로드맵 <em>Next quarter</em></h3></div>' +
      '  <div class="roadmap">' + roadmap + '</div>' +
      '</div>';
  }

  /* ---------------- open / close ---------------- */

  function renderReport(s) {
    current = s;
    renderProfile(s);
    renderTabs();
    renderDiagnostic(s);
    renderMonthly(s);
    renderQuarterly(s);
    selectTab('diagnostic');
    printMeta.textContent = s.name.en + ' · ' + s.code + ' · ' + fmtDate(DATA.updatedAt);
    miniLabel.textContent = ko(s.name) || s.name.en;
    var gameBtn = document.getElementById('gameBtn');
    if (gameBtn) gameBtn.href = 'game.html?code=' + encodeURIComponent(s.code);
    document.getElementById('updatedAt').textContent = fmtDate(DATA.updatedAt);
    document.title = s.name.en + ' · 하루쌤 한국어 리포트';
  }

  function openStudent(s) {
    s.name = s.name || { ko: s.code, en: s.code };
    s.goal = s.goal || { ko: '', en: '' };
    s.native = s.native || { ko: '', en: '' };
    s.teacher = s.teacher || { ko: '선생님', en: 'Teacher' };
    s.lessonFormat = s.lessonFormat || { ko: '', en: '' };
    renderReport(s);
    loginView.hidden = true;
    reportView.hidden = false;
    try { sessionStorage.setItem('dk.student', s.code); } catch (e) {}
    clearError();
    window.scrollTo(0, 0);
    var h = profileEl.querySelector('.student-name');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }

  function logout() {
    current = null;
    try { sessionStorage.removeItem('dk.student'); } catch (e) {}
    reportView.hidden = true;
    loginView.hidden = false;
    document.title = '하루쌤 한국어 · 학생 성장 리포트 | HARU KOREAN';
    codeInput.value = '';
    clearError();
    attempts = 0;
    window.scrollTo(0, 0);
    codeInput.focus({ preventScroll: true });
  }

  function showError(msg) {
    codeError.textContent = msg;
    codeInput.setAttribute('aria-invalid', 'true');
  }

  function clearError() {
    codeError.textContent = '';
    codeInput.removeAttribute('aria-invalid');
  }

  /* ---------------- login wiring ---------------- */

  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var code = normalize(codeInput.value);
    if (!code) {
      showError('학생 코드를 입력해 주세요.');
      codeInput.focus();
      return;
    }
    var s = STUDENTS[code];
    if (!s) {
      attempts += 1;
      showError(attempts >= 3
        ? '코드를 찾지 못했어요. 선생님께 한 번 더 확인해 주세요.'
        : '코드를 찾지 못했어요. 철자를 다시 확인해 주세요.');
      codeInput.select();
      return;
    }
    openStudent(s);
  });

  codeInput.addEventListener('input', clearError);

  document.getElementById('demoBtn').addEventListener('click', function () {
    var s = STUDENTS.DEMO01;
    if (s) { codeInput.value = 'DEMO01'; openStudent(s); }
    else showError('체험용 데이터를 불러오지 못했어요.');
  });

  /* 로그인 화면 ‘다른 샘플’ 칩 — data/students.js 의 samples 목록에서 그린다.
     체험용 코드 버튼(DEMO01)이 이미 열어 주는 코드는 중복해서 넣지 않는다. */
  (function renderSampleChips() {
    var wrap = document.getElementById('sampleList');
    if (!wrap) return;
    var codes = (DATA.samples || []).filter(function (c) { return c && normalize(c) !== 'DEMO01'; });
    if (!codes.length) { wrap.hidden = true; return; }
    wrap.innerHTML = '다른 샘플' + codes.map(function (c) {
      return '<button type="button" class="chip" data-code="' + esc(c) + '">' + esc(c) + '</button>';
    }).join('');
  })();

  Array.prototype.forEach.call(document.querySelectorAll('.chip[data-code]'), function (chip) {
    chip.addEventListener('click', function () {
      var s = STUDENTS[normalize(chip.getAttribute('data-code'))];
      if (s) { codeInput.value = s.code; openStudent(s); }
    });
  });

  document.getElementById('logoutBtn').addEventListener('click', logout);
  document.getElementById('logoutBtn2').addEventListener('click', logout);

  var tabBeforePrint = 'diagnostic';

  function doPrint(onlyCurrent) {
    var active = tabsEl.querySelector('.tab[aria-selected="true"]');
    tabBeforePrint = active ? active.getAttribute('data-tab') : 'diagnostic';
    document.body.classList.toggle('print-current', !!onlyCurrent);
    window.print();
  }

  document.getElementById('printBtn').addEventListener('click', function () { doPrint(false); });
  document.getElementById('printBtn2').addEventListener('click', function () { doPrint(false); });
  document.getElementById('printBtnOnly').addEventListener('click', function () { doPrint(true); });

  document.getElementById('homeBtn').addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  tabsEl.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.tab') : null;
    if (btn) selectTab(btn.getAttribute('data-tab'));
  });

  tabsEl.addEventListener('keydown', function (e) {
    var keys = { ArrowRight: 1, ArrowLeft: -1, Home: 0, End: 0 };
    if (!(e.key in keys)) return;
    var ids = TABS.map(function (t) { return t.id; });
    var active = tabsEl.querySelector('.tab[aria-selected="true"]');
    var idx = active ? ids.indexOf(active.getAttribute('data-tab')) : 0;
    if (e.key === 'Home') idx = 0;
    else if (e.key === 'End') idx = ids.length - 1;
    else idx = (idx + keys[e.key] + ids.length) % ids.length;
    e.preventDefault();
    selectTab(ids[idx], true);
  });

  window.addEventListener('afterprint', function () {
    document.body.classList.remove('print-current');
    if (current) selectTab(tabBeforePrint);
  });

  /* ---------------- boot ---------------- */

  var saved = null;
  try { saved = sessionStorage.getItem('dk.student'); } catch (e) {}
  if (saved && STUDENTS[saved]) {
    openStudent(STUDENTS[saved]);
  }
})();
