/* ============================================================
   DASOL KOREAN · 학생 성장 리포트 포털
   데이터는 data/students.js 에서 읽습니다. 이 파일은 건드리지 않아도 됩니다.
   ============================================================ */
(function () {
  'use strict';

  var DATA = window.PORTAL_DATA || {};
  var STUDENTS = DATA.students || {};
  var SKILLS = DATA.skills || [];
  var LEVELS = DATA.levels || [];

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
    return { ko: '', en: '' };
  }

  function yearsOf(list) {
    var years = list.filter(Boolean).map(function (d) { return String(d).slice(0, 4); });
    return years.length ? years[0] : '';
  }

  /* ---------------- radar chart ---------------- */

  var RADAR = { W: 420, H: 340, cx: 210, cy: 168, R: 94 };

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
    var angles = SKILLS.map(function (_, i) { return i * 72 - 90; });
    var out = [];
    var afterVals = SKILLS.map(function (s) { return Number(after[s.key] || 0); });
    var beforeVals = before ? SKILLS.map(function (s) { return Number(before[s.key] || 0); }) : null;

    out.push('<svg viewBox="0 0 ' + RADAR.W + ' ' + RADAR.H + '" role="img" aria-label="' +
      esc('5개 영역 레이더 차트. ' + SKILLS.map(function (s, i) {
        return s.ko + ' ' + afterVals[i] + '점';
      }).join(', ')) + '">');

    out.push('<defs><linearGradient id="radarFill" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#4f6b57" stop-opacity=".26"/>' +
      '<stop offset="100%" stop-color="#4f6b57" stop-opacity=".1"/></linearGradient></defs>');

    // rings
    for (var ring = 5; ring >= 1; ring--) {
      var ringPts = angles.map(function (deg) {
        var p = polar((RADAR.R * ring) / 5, deg);
        return p[0].toFixed(1) + ',' + p[1].toFixed(1);
      }).join(' ');
      out.push('<polygon points="' + ringPts + '" fill="' + (ring === 5 ? '#fdfbf6' : 'none') +
        '" stroke="#e7dfd0" stroke-width="1"/>');
    }

    // axes
    angles.forEach(function (deg) {
      var p = polar(RADAR.R, deg);
      out.push('<line x1="' + RADAR.cx + '" y1="' + RADAR.cy + '" x2="' + p[0].toFixed(1) +
        '" y2="' + p[1].toFixed(1) + '" stroke="#ece5d7" stroke-width="1"/>');
    });

    // before polygon
    if (beforeVals) {
      out.push('<polygon points="' + pointsAttr(beforeVals) + '" fill="rgba(109,118,138,.10)" ' +
        'stroke="#8b93a3" stroke-width="1.4" stroke-dasharray="4 3" stroke-linejoin="round"/>');
    }

    // after polygon
    out.push('<polygon points="' + pointsAttr(afterVals) + '" fill="url(#radarFill)" ' +
      'stroke="#4f6b57" stroke-width="2" stroke-linejoin="round"/>');

    // dots
    afterVals.forEach(function (v, i) {
      var p = polar((RADAR.R * v) / 5, angles[i]);
      out.push('<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) +
        '" r="3.6" fill="#fffdf8" stroke="#4f6b57" stroke-width="1.8"/>');
    });

    // labels
    SKILLS.forEach(function (s, i) {
      var p = polar(RADAR.R + 28, angles[i]);
      var anchor = p[0] > RADAR.cx + 8 ? 'start' : (p[0] < RADAR.cx - 8 ? 'end' : 'middle');
      var isTop = p[1] < RADAR.cy - 60;
      var baseY = isTop ? p[1] - 6 : p[1] + 6;
      out.push('<text x="' + p[0].toFixed(1) + '" y="' + baseY.toFixed(1) + '" text-anchor="' + anchor +
        '" font-family="Pretendard, Apple SD Gothic Neo, Noto Sans KR, sans-serif" font-size="12.5" ' +
        'font-weight="600" fill="#3d4657">' + esc(s.ko) + '</text>');
      out.push('<text x="' + p[0].toFixed(1) + '" y="' + (baseY + 12).toFixed(1) + '" text-anchor="' + anchor +
        '" font-family="Iowan Old Style, Georgia, serif" font-size="9.5" letter-spacing=".9" ' +
        'fill="#78808f">' + esc(s.en.toUpperCase()) + '</text>');
    });

    out.push('</svg>');
    return out.join('');
  }

  function radarCard(student, opts) {
    opts = opts || {};
    var after = opts.after;
    var before = opts.before;
    return '' +
      '<div class="card radar-card">' +
      '  <div class="radar-title">' +
      '    <h4>' + esc(opts.titleKo || '5대 영역') + ' <em>' + esc(opts.titleEn || 'Five core skills') + '</em></h4>' +
      '    <span>' + esc(opts.scale || '1 — 5') + '</span>' +
      '  </div>' +
      '  <div class="radar-wrap">' + radarSVG(after, before) + '</div>' +
      '  <div class="radar-legend">' +
      (before ? '<span><i class="before"></i>' + esc(opts.beforeLabel || '첫 수업') + '</span>' : '') +
      '    <span><i class="after"></i>' + esc(opts.afterLabel || '현재') + '</span>' +
      '  </div>' +
      (opts.summary ? '  <div class="radar-summary"><p>' + esc(ko(opts.summary)) +
        (en(opts.summary) ? '<span class="en">' + esc(en(opts.summary)) + '</span>' : '') + '</p></div>' : '') +
      '</div>';
  }

  /* ---------------- profile ---------------- */

  function renderProfile(s) {
    var lv = levelName(s.level);
    var pips = '';
    for (var i = 1; i <= 5; i++) {
      var cls = i < s.level ? 'on' : (i === s.level ? 'on now' : '');
      pips += '<i class="' + cls + '"></i>';
    }
    profileEl.innerHTML = '' +
      '<div>' +
      '  <p class="eyebrow"><span class="dot"></span>Student report · ' + esc(yearsOf([s.startedAt, DATA.updatedAt])) + '</p>' +
      '  <h1 class="student-name">' + esc(s.name.en) + '<span class="ko">' + esc(s.name.ko) + '</span></h1>' +
      '  <div class="profile-tags">' +
      '    <span class="goal-chip">' + esc(ko(s.goal)) + (en(s.goal) ? '<span class="en">' + esc(en(s.goal)) + '</span>' : '') + '</span>' +
      '    <span class="native-tag">' + esc(ko(s.native)) + ' · ' + esc(en(s.native)) + '</span>' +
      '  </div>' +
      '  <div class="profile-meta">' +
      '    <span>누적 수업 <b>' + esc(s.totalLessons) + '회</b></span>' +
      '    <span>' + esc(ko(s.lessonFormat)) + '</span>' +
      '    <span>시작 ' + esc(fmtDate(s.startedAt)) + '</span>' +
      '    <span>담당 ' + esc(ko(s.teacher)) + '</span>' +
      '  </div>' +
      '</div>' +
      '<aside class="level-card">' +
      '  <p class="lbl">현재 레벨 · Current level</p>' +
      '  <div class="level-line"><span class="lv">Lv.' + esc(s.level) + '<em>/5</em></span>' +
      '    <span class="level-name">' + esc(lv.ko) + '<em>' + esc(lv.en) + '</em></span></div>' +
      '  <div class="pips" aria-label="레벨 ' + esc(s.level) + ' / 5">' + pips + '</div>' +
      '</aside>';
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

  function repHead(num, titleKo, titleEn, s, meta) {
    return '' +
      '<div class="rep-head">' +
      '  <div>' +
      '    <p class="rep-kicker"><b>' + num + '</b> &nbsp;·&nbsp; ' + esc(titleEn) + ' report</p>' +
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

  /* ---------------- diagnostic ---------------- */

  function renderDiagnostic(s) {
    var panel = document.getElementById('panel-diagnostic');
    var d = s.diagnostic;
    panel.classList.toggle('is-pending', !d);
    if (!d) {
      panel.innerHTML = repHead('01', '첫 수업 진단', 'Diagnostic', s, { session: '준비 중', date: '' }) +
        pendingPanel('01', '진단 리포트가 아직 없어요',
          '첫 수업이 끝나면 이 자리에 다섯 영역의 진단과 4주 플랜이 열립니다.',
          'The first diagnostic opens here after your first lesson.');
      return;
    }

    var skillRows = SKILLS.map(function (sk) {
      var score = Number((d.scores || {})[sk.key] || 0);
      var c = (d.comments || {})[sk.key] || {};
      return '' +
        '<div class="skill-row">' +
        '  <span class="score-badge s' + score + '">' + score + '</span>' +
        '  <div>' +
        '    <div class="skill-name"><b>' + esc(sk.ko) + '</b><span>' + esc(sk.en) + '</span></div>' +
        '    <p class="skill-comment">' + esc(ko(c)) + (en(c) ? '<span class="en">' + esc(en(c)) + '</span>' : '') + '</p>' +
        '  </div>' +
        '</div>';
    }).join('');

    var utters = (d.utterances || []).map(function (u) {
      return '' +
        '<div class="utter-wrap">' +
        '<article class="utter">' +
        '  <div class="utter-side before">' +
        '    <div class="utter-tag"><span class="dot"></span>학생이 한 말 · Before</div>' +
        '    <p class="utter-q">' + esc(u.student) + '</p>' +
        (u.studentEn ? '<p class="utter-en">' + esc(u.studentEn) + '</p>' : '') +
        '    <span class="utter-arrow" aria-hidden="true">→</span>' +
        '  </div>' +
        '  <div class="utter-side after">' +
        '    <div class="utter-tag"><span class="dot"></span>' + esc(ko(s.teacher)) + ' 교정 · After</div>' +
        '    <p class="utter-q">' + esc(u.teacher) + '</p>' +
        (u.teacherEn ? '<p class="utter-en">' + esc(u.teacherEn) + '</p>' : '') +
        '  </div>' +
        '</article>' +
        (u.note ? '<div class="why"><span class="lbl">Why</span><p>' + esc(ko(u.note)) +
          (en(u.note) ? '<span class="en">' + esc(en(u.note)) + '</span>' : '') + '</p></div>' : '') +
        '</div>';
    }).join('');

    var plan = (d.plan || []).map(function (p) {
      return '' +
        '<div class="plan-row">' +
        '  <span class="wk">' + esc(p.week) + '</span>' +
        '  <div><h4>' + esc(ko(p.title)) + (en(p.title) ? '<em>' + esc(en(p.title)) + '</em>' : '') + '</h4>' +
        '  <p>' + esc(ko(p.body)) + (en(p.body) ? '<span class="en">' + esc(en(p.body)) + '</span>' : '') + '</p></div>' +
        '</div>';
    }).join('');

    panel.innerHTML = '' +
      repHead('01', '첫 수업 진단', 'Diagnostic', s, {
        session: ko(d.session) + ' · ' + en(d.session),
        date: fmtDate(d.date)
      }) +

      '<div class="block">' +
      '  <div class="block-head"><h3>다섯 영역 진단 <em>Five core skills</em></h3>' +
      '    <p>1점 · 아직 낯섦 &nbsp;/&nbsp; 5점 · 자연스러움</p></div>' +
      '  <div class="split">' +
      radarCard(s, { after: d.scores, titleKo: '첫 수업 진단', titleEn: 'Diagnostic', afterLabel: '진단 점수 · 1회차', summary: d.summary }) +
      '    <div class="card skill-list">' + skillRows + '</div>' +
      '  </div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>오늘의 Before 문장 <em>Your words, corrected</em></h3>' +
      '    <p>수업 중 실제로 하신 말 ' + (d.utterances || []).length + '개</p></div>' +
      utters +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>오늘의 강점 <em>What already works</em></h3></div>' +
      '  <div class="strength">' +
      '    <p class="eyebrow">Strength · 01</p>' +
      '    <h4>' + esc(ko((d.strength || {}).title)) + '<em>' + esc(en((d.strength || {}).title)) + '</em></h4>' +
      '    <p>' + esc(ko((d.strength || {}).body)) + '</p>' +
      '    <p class="en">' + esc(en((d.strength || {}).body)) + '</p>' +
      '  </div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>4주 맞춤 플랜 <em>Four-week plan</em></h3>' +
      '    <p>첫 4주는 말문을 여는 데 집중합니다</p></div>' +
      '  <div class="plan">' + plan + '</div>' +
      '</div>';
  }

  /* ---------------- monthly ---------------- */

  function renderMonthly(s) {
    var panel = document.getElementById('panel-monthly');
    var m = s.monthly;
    panel.classList.toggle('is-pending', !m);
    if (!m) {
      panel.innerHTML = repHead('02', '한 달 리포트', 'Monthly', s, { session: '준비 중', date: '' }) +
        pendingPanel('02', '한 달 리포트는 아직 준비 중이에요',
          '수업이 한 달쯤 쌓이면 첫 달의 문장 비교와 이번 달 표현이 이 자리에 열립니다.',
          'This opens once a month of lessons is on record — with before-and-after sentences and the month’s expressions.');
      return;
    }

    var stats = (m.stats || []).map(function (st) {
      return '<div class="stat"><b>' + esc(st.value) + '</b><span>' + esc(ko(st.label)) +
        (en(st.label) ? '<em>' + esc(en(st.label)) + '</em>' : '') + '</span></div>';
    }).join('');

    var beforeMonth = s.diagnostic ? monthLabel(s.diagnostic.date) : '';
    var afterMonth = monthLabel(m.date);

    var compares = (m.compare || []).map(function (c) {
      return '' +
        '<article class="compare">' +
        '  <div class="col before">' +
        '    <div class="col-label">' + esc(beforeMonth) + ' · Before</div>' +
        '    <blockquote>' + esc(c.before) + '</blockquote>' +
        '  </div>' +
        '  <div class="mid" aria-hidden="true">' +
        '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M4 12h15M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '  </div>' +
        '  <div class="col after">' +
        '    <div class="col-label">' + esc(afterMonth) + ' · After</div>' +
        '    <blockquote>' + esc(c.after) + '</blockquote>' +
        '  </div>' +
        (c.note ? '<p class="compare-note">' + esc(ko(c.note)) +
          (en(c.note) ? '<span class="en">' + esc(en(c.note)) + '</span>' : '') + '</p>' : '') +
        '</article>';
    }).join('');

    var mastered = (m.mastered || []).map(function (mc) {
      return '' +
        '<div class="m-card">' +
        '  <p class="m-expr">' + esc(mc.expression) + '</p>' +
        '  <p class="m-mean">' + esc(ko(mc.meaning)) +
        (en(mc.meaning) ? '<span class="en">' + esc(en(mc.meaning)) + '</span>' : '') + '</p>' +
        (mc.example ? '<p class="m-example">' + esc(mc.example) + '</p>' : '') +
        '</div>';
    }).join('');

    var missions = (m.missions || []).map(function (ms, i) {
      return '' +
        '<div class="mission">' +
        '  <span class="no">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
        '  <div><h4>' + esc(ko(ms.title)) + (en(ms.title) ? '<em>' + esc(en(ms.title)) + '</em>' : '') + '</h4>' +
        '  <p>' + esc(ko(ms.body)) + (en(ms.body) ? '<span class="en">' + esc(en(ms.body)) + '</span>' : '') + '</p></div>' +
        '</div>';
    }).join('');

    panel.innerHTML = '' +
      repHead('02', '한 달 리포트', 'Monthly', s, {
        session: ko(m.session) + ' · ' + en(m.session),
        date: fmtDate(m.date)
      }) +

      '<div class="block">' +
      '  <div class="block-head"><h3>이번 달 기록 <em>This month</em></h3></div>' +
      '  <div class="stats">' + stats + '</div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>Before → After <em>One month apart</em></h3>' +
      '    <p>첫 수업의 문장이 한 달 뒤 어떻게 달라졌는지</p></div>' +
      compares +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>이번 달 마스터한 표현 <em>Expressions mastered</em></h3>' +
      '    <p>' + (m.mastered || []).length + '개</p></div>' +
      '  <div class="mastered">' + mastered + '</div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>다음 달 미션 <em>Next month’s missions</em></h3></div>' +
      '  <div class="missions">' + missions + '</div>' +
      '</div>';
  }

  /* ---------------- quarterly ---------------- */

  function renderQuarterly(s) {
    var panel = document.getElementById('panel-quarterly');
    var q = s.quarterly;
    panel.classList.toggle('is-pending', !q);
    if (!q) {
      panel.innerHTML = repHead('03', '분기 리포트', 'Quarterly', s, { session: '준비 중', date: '' }) +
        pendingPanel('03', '분기 리포트는 아직 준비 중이에요',
          '세 달의 수업이 쌓이면 첫 수업과 지금을 겹쳐 놓은 성장 그래프가 이 자리에 열립니다.',
          'This opens after three months of lessons, with the first and latest scores overlaid.');
      return;
    }

    var before = s.diagnostic ? s.diagnostic.scores : null;
    var after = q.scores || {};

    var deltas = SKILLS.map(function (sk) {
      var b = Number((before || {})[sk.key] || 0);
      var a = Number(after[sk.key] || 0);
      var diff = a - b;
      return '' +
        '<div class="delta-row">' +
        '  <span class="delta-name">' + esc(sk.ko) + '<em>' + esc(sk.en) + '</em></span>' +
        '  <span class="delta-track" aria-hidden="true">' +
        '    <i style="width:' + ((b / 5) * 100).toFixed(0) + '%"></i>' +
        '    <b style="width:' + ((a / 5) * 100).toFixed(0) + '%"></b>' +
        '  </span>' +
        '  <span class="delta-num"><span class="from">' + b + '</span>→<span class="to">' + a + '</span>' +
        (diff > 0 ? '<span class="up">+' + diff + '</span>' : '') + '</span>' +
        '</div>';
    }).join('');

    var totals = (q.totals || []).map(function (t) {
      return '<div class="total"><b>' + esc(t.value) + '</b><span>' + esc(ko(t.label)) +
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
        '<div class="road-row">' +
        '  <div class="road-when">' + esc(ko(r.period)) + '<em>' + esc(en(r.period)) + '</em></div>' +
        '  <div><h4>' + esc(ko(r.title)) + '</h4>' +
        '  <p>' + esc(ko(r.body)) + (en(r.body) ? '<span class="en">' + esc(en(r.body)) + '</span>' : '') + '</p></div>' +
        '</div>';
    }).join('');

    panel.innerHTML = '' +
      repHead('03', '분기 리포트', 'Quarterly', s, {
        session: ko(q.session) + ' · ' + en(q.session),
        date: fmtDate(q.date)
      }) +

      '<div class="block">' +
      '  <div class="block-head"><h3>3개월 성장 <em>Three months, overlaid</em></h3>' +
      '    <p>첫 수업 점수와 지금 점수</p></div>' +
      '  <div class="split">' +
      radarCard(s, {
        after: after, before: before,
        titleKo: '성장 비교', titleEn: 'Growth', beforeLabel: '첫 수업', afterLabel: '3개월 후'
      }) +
      '    <div class="card delta-list">' + deltas + '</div>' +
      '  </div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>누적 기록 <em>Totals</em></h3></div>' +
      '  <div class="totals">' + totals + '</div>' +
      '</div>' +

      '<div class="block">' +
      '  <div class="block-head"><h3>3개월 요약 <em>The short version</em></h3></div>' +
      '  <div class="summary">' + summaryKoHtml +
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
    document.getElementById('updatedAt').textContent = fmtDate(DATA.updatedAt);
    document.title = s.name.en + ' · 다솔 한국어 리포트';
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
    document.title = '다솔 한국어 · 학생 성장 리포트 | DASOL KOREAN';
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
