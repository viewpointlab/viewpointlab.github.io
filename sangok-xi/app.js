/* 산곡역자이 힐스테이트&하늘채 · interaction */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var SITE = 'https://viewpointlab.github.io/sangok-xi/';

  /* ============================================================
     담당자 정보 — 여기 1곳만 고치면 명함·헤더가 전부 바뀝니다.
     tel 에 직통번호를 넣으면 전화·문자 버튼이 자동으로 살아납니다.
     예) tel: '032-000-0000', sms: '010-0000-0000'
     ============================================================ */
  var CARD = {
    org: '산곡역자이 힐스테이트&하늘채 분양상담실',
    name: '김한국',
    title: '팀장 · 산곡역자이 힐스테이트&하늘채 담당',
    tel: '010-5258-9086',
    sms: '010-5258-9086'
  };

  var digits = function (s) { return String(s || '').replace(/[^0-9]/g, ''); };

  (function renderCard() {
    var telTxt = CARD.tel || '상담번호 준비중';
    $$('[data-card-org]').forEach(function (el) { el.textContent = CARD.org; });
    $$('[data-card-name]').forEach(function (el) { el.textContent = CARD.name; });
    $$('[data-card-title]').forEach(function (el) { el.textContent = CARD.title; });
    $$('[data-card-tel]').forEach(function (el) {
      el.textContent = telTxt;
      el.classList.toggle('is-ph', !CARD.tel);
    });
    $$('[data-card-tel-hdr]').forEach(function (el) { el.textContent = CARD.tel || '바로 물어보기'; });
    $$('[data-card-meta]').forEach(function (el) {
      el.textContent = CARD.tel ? '담당자 직통 · 탭하면 바로 연결됩니다' : 'AI 상담으로 먼저 문의해 주세요';
    });

    var callBtns = $$('[data-card-call]');
    var smsBtns = $$('[data-card-sms]');
    if (!digits(CARD.tel)) {
      callBtns.forEach(function (a) {
        a.removeAttribute('href');
        a.setAttribute('role', 'button');
        a.textContent = '☎ 상담 연결';
        a.addEventListener('click', function (e) { e.preventDefault(); openReg(); });
      });
    } else {
      callBtns.forEach(function (a) { a.href = 'tel:' + digits(CARD.tel); });
    }
    if (!digits(CARD.sms || CARD.tel)) {
      smsBtns.forEach(function (a) {
        a.removeAttribute('href');
        a.setAttribute('role', 'button');
        a.addEventListener('click', function (e) { e.preventDefault(); openReg(); });
      });
    } else {
      smsBtns.forEach(function (a) { a.href = 'sms:' + digits(CARD.sms || CARD.tel); });
    }
  })();

  /* ---------------- header ---------------- */
  var hdr = $('#hdr');
  var onScroll = function () {
    if (window.scrollY > 40) hdr.classList.add('is-solid');
    else hdr.classList.remove('is-solid');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  document.documentElement.style.scrollPaddingTop = 'calc(var(--hdr) + 24px)';

  /* ---------------- scrollspy ---------------- */
  var NAV_SECTIONS = [
    ['top', 'top'], ['numbers', 'top'], ['quick', 'top'],
    ['summary', 'summary'], ['location', 'location'], ['landmark', 'location'],
    ['site', 'site'], ['unit', 'unit'], ['community', 'community'],
    ['premium', 'premium'], ['contact', 'contact']
  ];
  var navLinks = $$('.hdr__nav a[data-spy]');
  var spyTick = false;
  function spy() {
    spyTick = false;
    var off = (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr'), 10) || 80) + 70;
    var cur = 'top';
    NAV_SECTIONS.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el && el.getBoundingClientRect().top <= off) cur = pair[1];
    });
    navLinks.forEach(function (a) { a.classList.toggle('is-cur', a.getAttribute('data-spy') === cur); });
  }
  window.addEventListener('scroll', function () {
    if (!spyTick) { spyTick = true; requestAnimationFrame(spy); }
  }, { passive: true });
  window.addEventListener('resize', spy, { passive: true });
  window.addEventListener('load', spy);
  spy();

  /* ---------------- reveal ---------------- */
  if ('IntersectionObserver' in window) {
    var targets = $$('.sec__head, .shot, .prem, .facts, .com, .unit, .tabs, .zlist, .faclist, .lu, .callband, .scardwrap, .nums, .qnav, .mapcard, .tblwrap');
    targets.forEach(function (el) { el.classList.add('rv'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- count-up ---------------- */
  function fmt(n, dec) {
    var v = dec ? n.toFixed(dec) : Math.round(n);
    return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    if (isNaN(target)) return;
    var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    var suffix = el.innerHTML.replace(/^[\d,.\s]+/, '');
    var dur = 1100, t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.innerHTML = fmt(target * eased, dec) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.innerHTML = fmt(target, dec) + suffix;
    }
    requestAnimationFrame(step);
  }
  (function () {
    var nums = $$('[data-count]');
    if (!nums.length || !('IntersectionObserver' in window)) return;
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { countUp(e.target); co.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    nums.forEach(function (el) { co.observe(el); });
  })();

  /* ---------------- ticker: pause on hover ---------------- */
  var track = $('.ticker__track');
  if (track) {
    track.addEventListener('mouseenter', function () { track.style.animationPlayState = 'paused'; });
    track.addEventListener('mouseleave', function () { track.style.animationPlayState = 'running'; });
  }

  /* ---------------- unit tabs ---------------- */
  var UNITS = {
    '50a': { name: '50<sup>A</sup>', tag: '복도형 2Bay · 2Room', ex: '50.2600', sup: '68.2700', py: '20.65', ct: '107.2800', n: 112, note: 'LDK형 ㄷ자 주방 · 거실-주방 맞통풍 · 현관 창고형 수납', img: 'plan-50a.jpg' },
    '50b': { name: '50<sup>B</sup>', tag: '복도형 2Bay · 2Room', ex: '50.2600', sup: '68.2600', py: '20.65', ct: '107.2700', n: 44, note: 'LDK형 ㄷ자 주방 · 거실-주방 맞통풍 · 현관 신발장', img: 'plan-50b.jpg' },
    '59a': { name: '59<sup>A</sup>', tag: '판상형 3Bay · 3Room', ex: '59.9500', sup: '81.3900', py: '24.62', ct: '127.9200', n: 307, note: '3면 발코니 · 맞통풍 구조 · 복도형 슈퍼신발장', img: 'plan-59a.jpg' },
    '59b': { name: '59<sup>B</sup>', tag: '판상형 4Bay · 3Room', ex: '59.9900', sup: '81.6500', py: '24.70', ct: '128.2100', n: 334, note: '침실 1·2·3 분리형 · 안방 팬트리&드레스룸 · 3면 발코니', img: 'plan-59b.jpg' },
    '59c': { name: '59<sup>C</sup>', tag: '타워형 2.5Bay · 3Room', ex: '59.9300', sup: '82.0700', py: '24.83', ct: '128.5800', n: 213, note: '가변형(거실형/2침실형) · 안방 팬트리&드레스룸 · 3면 발코니', img: 'plan-59c.jpg' },
    '75a': { name: '75<sup>A</sup>', tag: '판상형 2Bay · 3Room', ex: '75.5600', sup: '102.3600', py: '30.96', ct: '161.0000', n: 136, note: '2면 개방 침실 2개 · 현관 신발장·세탁실 · 안방 드레스룸&화장대', img: 'plan-75a.jpg' },
    '75b': { name: '75<sup>B</sup>', tag: '판상형 4Bay · 3Room+알파룸', ex: '75.6200', sup: '101.5400', py: '30.72', ct: '160.2200', n: 60, note: '3면 발코니 · 안방 드레스룸 · 현관 신발장·세탁실', img: 'plan-75b.jpg' },
    '84a': { name: '84<sup>A</sup>', tag: '판상형 2.5Bay · 3Room+알파룸', ex: '84.9200', sup: '114.7300', py: '34.71', ct: '180.6400', n: 20, note: '가변형 팬트리&드레스룸 · 현관 팬트리 · 발코니 2개소', img: 'plan-84a.jpg' },
    '84b': { name: '84<sup>B</sup>', tag: '판상형 4Bay · 3Room+알파룸', ex: '84.9800', sup: '113.7100', py: '34.40', ct: '179.6600', n: 63, note: '침실 2·3 분리형 · 드레스룸 · 발코니 2개소', img: 'plan-84b.jpg' }
  };
  var unitImg = $('#unitImg'), unitTag = $('#unitTag'), unitName = $('#unitName'),
      unitSpec = $('#unitSpec'), unitNote = $('#unitNote'), unitPanel = $('#panel-unit');
  function setUnit(key) {
    var u = UNITS[key];
    if (!u) return;
    $$('.tab', $('.tabs')).forEach(function (b) {
      var on = b.getAttribute('data-type') === key;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    unitImg.src = u.img;
    unitImg.alt = key.toUpperCase() + ' 타입 평면도';
    unitImg.setAttribute('data-zoom', key.toUpperCase() + ' 타입 평면도');
    unitTag.textContent = u.tag;
    unitName.innerHTML = u.name + ' 타입';
    unitSpec.innerHTML =
      '<div><dt>전용면적</dt><dd>' + u.ex + '㎡</dd></div>' +
      '<div><dt>공급면적</dt><dd>' + u.sup + '㎡ <span class="dim">(' + u.py + '평)</span></dd></div>' +
      '<div><dt>계약면적</dt><dd>' + u.ct + '㎡</dd></div>' +
      '<div><dt>일반분양</dt><dd>' + u.n + '세대</dd></div>';
    unitNote.textContent = u.note;
    if (unitPanel) unitPanel.setAttribute('aria-labelledby', 'tab-' + key);
  }
  $$('.tab').forEach(function (b) {
    b.addEventListener('click', function () { setUnit(b.getAttribute('data-type')); });
  });

  /* ---------------- modals ---------------- */
  var openModalEl = null;
  function openModal(el) {
    if (!el) return;
    closeChat();
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    openModalEl = el;
    var focusable = el.querySelector('button, a, input');
    if (focusable) setTimeout(function () { focusable.focus({ preventScroll: true }); }, 30);
  }
  function closeModal(el) {
    el = el || openModalEl;
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    openModalEl = null;
  }
  $$('[data-modal-close]').forEach(function (b) {
    b.addEventListener('click', function () { closeModal(b.closest('.modal')); });
  });
  $$('.modal').forEach(function (m) {
    m.addEventListener('click', function (e) { if (e.target === m) closeModal(m); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (openModalEl) closeModal(); closeChat(); }
  });

  /* ---------------- interest popup ---------------- */
  var joinModal = $('#modalJoin');
  function openReg() { openModal(joinModal); }
  $$('[data-reg-open]').forEach(function (b) {
    b.addEventListener('click', function () { openReg(); });
  });
  $$('[data-join-close]').forEach(function (b) {
    b.addEventListener('click', function () { closeModal(joinModal); });
  });
  function todayKey() { return new Date().toISOString().slice(0, 10); }
  function autoJoin() {
    try {
      if (localStorage.getItem('sangokJoinHide') === todayKey()) return;
      if (sessionStorage.getItem('sangokJoinShown')) return;
      sessionStorage.setItem('sangokJoinShown', '1');
    } catch (e) {}
    openReg();
  }
  var hideToday = $('#joinHide');
  if (hideToday) hideToday.addEventListener('change', function () {
    try {
      if (hideToday.checked) localStorage.setItem('sangokJoinHide', todayKey());
      else localStorage.removeItem('sangokJoinHide');
    } catch (e) {}
  });
  setTimeout(function () {
    if (!openModalEl && window.scrollY > 200) autoJoin();
  }, 42000);
  window.addEventListener('scroll', function () {
    if (openModalEl) return;
    var h = document.documentElement;
    if ((h.scrollTop || document.body.scrollTop) / (h.scrollHeight - h.clientHeight) > 0.55) autoJoin();
  }, { passive: true, once: true });

  /* ---------------- smart card ---------------- */
  $$('[data-card-open]').forEach(function (b) {
    b.addEventListener('click', function () { openModal($('#modalCard')); });
  });
  var toastEl = $('#toast');
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }
  function copyText(txt, okMsg) {
    var done = function () { toast(okMsg); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done, function () { fallbackCopy(txt, done); });
    } else fallbackCopy(txt, done);
  }
  function fallbackCopy(txt, done) {
    var ta = document.createElement('textarea');
    ta.value = txt; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('복사가 지원되지 않는 환경입니다'); }
    document.body.removeChild(ta);
  }
  function cardShareText() {
    return '[산곡역자이 힐스테이트&하늘채]\n' + CARD.name + ' · ' + (CARD.tel || CARD.org) + '\n' + SITE;
  }
  $$('[data-card-copy]').forEach(function (b) {
    b.addEventListener('click', function () { copyText(cardShareText(), '명함 링크를 복사했습니다'); });
  });
  $$('[data-card-share]').forEach(function (b) {
    b.addEventListener('click', function () {
      var data = { title: '산곡역자이 힐스테이트&하늘채', text: cardShareText(), url: SITE };
      if (navigator.share) {
        navigator.share(data).catch(function () {});
      } else {
        copyText(cardShareText(), '공유 문구를 복사했습니다');
      }
    });
  });

  /* ---------------- image zoom ---------------- */
  var imgModal = $('#modalImg'), zoomImg = $('#zoomImg'), zoomCap = $('#zoomCap'), zoomBtn = $('[data-zoom-toggle]');
  document.addEventListener('click', function (e) {
    var t = e.target.closest('.zoomable');
    if (!t) return;
    zoomImg.src = t.currentSrc || t.src;
    zoomImg.alt = t.alt || '';
    zoomImg.classList.remove('is-2x');
    if (zoomBtn) zoomBtn.setAttribute('aria-pressed', 'false');
    zoomCap.textContent = t.getAttribute('data-zoom') || t.alt || '';
    openModal(imgModal);
  });
  if (zoomBtn) zoomBtn.addEventListener('click', function () {
    var on = zoomImg.classList.toggle('is-2x');
    zoomBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    zoomBtn.textContent = on ? '원래 크기' : '확대 2×';
  });

  /* ---------------- forms ---------------- */
  function validTel(v) { return digits(v).length >= 9 && digits(v).length <= 11; }

  /* 관심고객 등록은 산곡역자이 전용 Worker(Cloudflare + D1)로 저장합니다. */
  var LEAD_API = 'https://hiuai-counter.badarogan33.workers.dev/sangok-leads';
  var LEAD_TIMEOUT = 12000;

  function postLead(name, tel, type) {
    return new Promise(function (resolve, reject) {
      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, LEAD_TIMEOUT);
      var done = function (r) { clearTimeout(timer); resolve(r); };
      fetch(LEAD_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, tel: tel, unit_type: type }),
        signal: ctrl ? ctrl.signal : undefined,
        cache: 'no-store'
      }).then(function (res) {
        res.json().then(function (data) { done({ http: res.status, data: data || {} }); }, function () {
          done({ http: res.status, data: {} });
        });
      }, function (e) { clearTimeout(timer); reject(e); });
    });
  }

  function bindForm(formId, errId, doneFn) {
    var f = $('#' + formId), err = $('#' + errId);
    if (!f) return;
    var busy = false;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return; /* 중복 제출 방지 — 응답이 올 때까지 버튼 잠급 */
      var name = f.querySelector('input[name="name"]');
      var tel = f.querySelector('input[name="tel"]');
      var agree = f.querySelector('input[type="checkbox"]');
      err.textContent = '';
      if (!name.value.trim()) { err.textContent = '성함을 입력해 주세요.'; name.focus(); return; }
      if (!validTel(tel.value)) { err.textContent = '연락처를 정확히 입력해 주세요. (예: 010-0000-0000)'; tel.focus(); return; }
      if (agree && !agree.checked) { err.textContent = '개인정보 수집·이용에 동의해 주세요.'; agree.focus(); return; }

      var type = f.querySelector('select');
      var typeVal = type ? type.value : '';
      var btn = f.querySelector('button[type="submit"]');
      var label = btn ? btn.textContent : '';
      busy = true;
      f.setAttribute('aria-busy', 'true');
      if (btn) { btn.disabled = true; btn.textContent = '등록 중…'; }

      var settle = function () {
        busy = false;
        f.removeAttribute('aria-busy');
        if (btn) { btn.disabled = false; btn.textContent = label; }
      };

      postLead(name.value.trim(), tel.value.trim(), typeVal).then(function (r) {
        settle();
        var d = r.data || {};
        if (r.http >= 200 && r.http < 300 && d.ok) {
          var nm = name.value.trim();
          f.reset();
          doneFn(nm, typeVal);
          return;
        }
        if (r.http === 400) {
          err.textContent = d.message || '입력하신 내용을 다시 확인해 주세요.';
          return;
        }
        err.textContent = '지금은 등록이 잠시 어려워요. 잠시 후 다시 시도하시거나 담당자 번호로 연락 주세요.';
      }, function () {
        settle();
        err.textContent = '연결이 불안정해 등록하지 못했어요. 잠시 후 다시 시도하시거나 담당자 번호로 연락 주세요.';
      });
    });
  }
  function doneModal(name, type) {
    var p = $('#regDoneP');
    if (p) {
      p.innerHTML =
        '<b>' + esc(name) + '</b>님' + (type ? ' · ' + esc(type) : '') +
        ' 관심고객으로 접수했습니다.<br>담당자가 순서대로 연락드립니다.';
    }
    openModal($('#modalReg'));
  }
  bindForm('regForm', 'formErr', doneModal);
  bindForm('joinForm', 'joinErr', function (name, type) {
    closeModal(joinModal);
    setTimeout(function () { doneModal(name, type); }, 120);
  });

  /* ---------------- 입지 개념도 ---------------- */
  var MAP_NODES = {
    site: { t: '사업지', d: '인천 부평구 산곡동 109번지 일원 · 20개동 2,706세대(일반분양 1,289)' },
    sangok: { t: '7호선 산곡역', d: '도보권(영업자료 5~6분) · 부평~도봉산 급행 27개 역' },
    bupyeong: { t: '부평역 · GTX-B(예정)', d: '7호선·1호선 환승, GTX-B 부평 정차 계획 · 도봉산→부평 약 30분(2030년 개통 목표)' },
    gyeongin: { t: '경인고속도로 지하화', d: '2027년 착공~2033년 완공 목표 · 지상부 도로·공원·녹지 조성' },
    gun: { t: '제1113공병단 부지', d: '문화시설·종합병원·주거시설 복합개발 추진 · 약 1.5만여 세대 배후수요' },
    camp: { t: '캠프마켓', d: '역사공원·시민광장 조성 사업 추진' },
    rh: { t: '산곡·청천 정비사업', d: '약 15,360세대(1.5만여 세대) 신주거타운 조성' }
  };
  var mapInfo = $('#mapInfo');
  function setNode(key) {
    var n = MAP_NODES[key];
    if (!n || !mapInfo) return;
    mapInfo.innerHTML = '<b>' + n.t + '</b> · ' + n.d;
    $$('.chip', $('.sdmap')).forEach(function (c) {
      c.classList.toggle('is-on', c.getAttribute('data-node') === key);
    });
    $$('.sdnode', $('.sdmap')).forEach(function (g) {
      g.classList.toggle('is-on', g.getAttribute('data-node') === key);
    });
  }
  $$('.sdmap [data-node]').forEach(function (el) {
    el.addEventListener('click', function () { setNode(el.getAttribute('data-node')); });
  });

  /* ---------------- chatbot ---------------- */
  var QA = window.QA || [];
  var chatPanel = $('#chatPanel'), chatBtn = $('#chatBtn'), chatBody = $('#chatBody'),
      chatForm = $('#chatForm'), chatInput = $('#chatInput'), chatQuick = $('#chatQuick');
  var greeted = false;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function bubble(text, mine) {
    var el = document.createElement('div');
    el.className = 'msg' + (mine ? ' msg--me' : '');
    el.innerHTML = '<div class="msg__b">' + esc(text).replace(/\n/g, '<br>') + '</div>';
    chatBody.appendChild(el);
    chatBody.scrollTop = chatBody.scrollHeight;
    return el;
  }
  function botReply(text, extraButtons) {
    var typing = document.createElement('div');
    typing.className = 'msg';
    typing.innerHTML = '<div class="msg__b msg__b--typing"><i></i><i></i><i></i></div>';
    chatBody.appendChild(typing);
    chatBody.scrollTop = chatBody.scrollHeight;
    setTimeout(function () {
      typing.remove();
      var b = bubble(text, false);
      if (extraButtons && extraButtons.length) {
        var wrap = document.createElement('div');
        wrap.className = 'msg__btns';
        extraButtons.forEach(function (q) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.textContent = q;
          btn.addEventListener('click', function () {
            if (q === '관심고객 등록하기') { closeChat(); openReg(); }
            else send(q);
          });
          wrap.appendChild(btn);
        });
        b.appendChild(wrap);
        chatBody.scrollTop = chatBody.scrollHeight;
      }
    }, 620);
  }
  function norm(s) {
    return String(s).toLowerCase().replace(/\s+/g, '').replace(/[?!.,~·"']/g, '');
  }
  function search(q) {
    var nq = norm(q);
    if (!nq) return null;
    var best = null, bestScore = 0;
    QA.forEach(function (item) {
      var score = 0;
      (item.k || []).forEach(function (k) {
        var nk = norm(k);
        if (!nk) return;
        if (nq === nk) score += 12;
        else if (nq.indexOf(nk) >= 0) score += 6 + Math.min(4, nk.length / 2);
        else if (nk.indexOf(nq) >= 0 && nq.length >= 2) score += 4;
      });
      var ntitle = norm(item.q);
      if (ntitle.indexOf(nq) >= 0) score += 5;
      if (score > bestScore) { bestScore = score; best = item; }
    });
    return bestScore >= 6 ? best : null;
  }
  function quickChips() {
    if (!chatQuick) return;
    chatQuick.innerHTML = '';
    ['단지 규모가 어떻게 되나요?', '분양가는 얼마인가요?', '산곡역까지 얼마나 걸리나요?', '커뮤니티 시설은?', '평면 타입 알려줘', '관심고객 등록 할게요']
      .forEach(function (q) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip';
        b.textContent = q;
        b.addEventListener('click', function () { send(q); });
        chatQuick.appendChild(b);
      });
  }
  function send(text) {
    var q = String(text || '').trim();
    if (!q) return;
    if (!chatPanel.classList.contains('is-open')) openChat();
    bubble(q, true);
    if (chatInput) chatInput.value = '';
    var hit = search(q);
    if (hit) {
      botReply(hit.a, null);
    } else if (/등록|상담|연락|전화|문의/.test(q)) {
      botReply('관심고객 등록을 도와드릴게요. 성함과 연락처를 남겨 주시면 담당자가 확인합니다.', ['관심고객 등록하기']);
    } else {
      var guess = QA.filter(function (item) {
        return (item.t || '').length && q.indexOf(item.t.replace(/[·\s]/g, '').slice(0, 2)) >= 0;
      }).slice(0, 2).map(function (i) { return i.q; });
      botReply('죄송합니다. 그 질문은 준비된 답변이 없습니다.\n아래 질문을 눌러보시거나, 관심고객으로 남겨주시면 담당자가 안내해 드립니다.', guess.length ? guess : ['사업개요 알려줘', '관심고객 등록하기']);
    }
  }
  function openChat() {
    if (!chatPanel) return;
    chatPanel.classList.add('is-open');
    chatPanel.setAttribute('aria-hidden', 'false');
    if (chatBtn) chatBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('chat-open');
    if (!greeted) {
      greeted = true;
      setTimeout(function () {
        bubble('안녕하세요. 산곡역자이 힐스테이트&하늘채 24시간 상담입니다.\n영업자료(2026.11)를 기준으로 안내드리고, 확정 전 사항은 공고 확인을 함께 안내드립니다.\n궁금한 점을 아래에 적거나 자주 묻는 질문을 눌러주세요.', false);
        quickChips();
      }, 250);
    }
    setTimeout(function () { if (chatInput) chatInput.focus({ preventScroll: true }); }, 320);
  }
  function closeChat() {
    if (!chatPanel || !chatPanel.classList.contains('is-open')) return;
    chatPanel.classList.remove('is-open');
    chatPanel.setAttribute('aria-hidden', 'true');
    if (chatBtn) chatBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('chat-open');
  }
  if (chatBtn) chatBtn.addEventListener('click', function () {
    if (chatPanel.classList.contains('is-open')) closeChat(); else openChat();
  });
  var chatClose = $('#chatClose');
  if (chatClose) chatClose.addEventListener('click', closeChat);
  $$('[data-chat-open]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); openChat(); });
  });
  if (chatForm) chatForm.addEventListener('submit', function (e) {
    e.preventDefault();
    send(chatInput.value);
  });

  /* ---------------- misc ---------------- */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (a.classList.contains('skip')) return;
      closeChat();
    });
  });
})();
