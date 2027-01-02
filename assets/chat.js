(function () {
  var root = document.getElementById('wa-chat');
  if (!root) return;
  var launcher = document.getElementById('wa-launcher');
  var panel = document.getElementById('wa-panel');
  var teaser = document.getElementById('wa-teaser');
  if (!launcher || !panel) return;

  var waBase = root.getAttribute('data-wa') || 'https://wa.me/6282213028718';
  var dot = launcher.querySelector('.wa-dot');
  var closeBtn = panel.querySelector('.wa-close');
  var teaserClose = teaser ? teaser.querySelector('.wa-teaser-close') : null;
  var mainLinks = root.querySelectorAll('[data-wa-main], #wa-launcher');

  // Pesan WhatsApp disesuaikan dengan halaman yang sedang dibuka.
  var h1 = document.querySelector('h1');
  var page = h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : '';
  if (page.length > 110) page = page.slice(0, 107).replace(/\s+\S*$/, '') + '...';
  if (page) {
    var msg = 'Halo Mas Juki, saya ingin konsultasi layanan tentang "' + page + '". Mohon informasi lebih lanjut. Terima kasih.';
    var pageUrl = waBase + '?text=' + encodeURIComponent(msg);
    mainLinks.forEach(function (a) { a.setAttribute('href', pageUrl); });
  }

  function track(name, params) {
    window.dataLayer = window.dataLayer || [];
    var data = { event: name };
    if (params) for (var k in params) data[k] = params[k];
    window.dataLayer.push(data);
  }
  function store(v) {
    try { sessionStorage.setItem('wa_teaser_v1', v); } catch (e) {}
  }
  function seen() {
    try { return sessionStorage.getItem('wa_teaser_v1') === '1'; } catch (e) { return false; }
  }

  var open = false;
  function setOpen(next) {
    open = next;
    panel.hidden = !next;
    launcher.setAttribute('aria-expanded', next ? 'true' : 'false');
    root.classList.toggle('is-open', next);
    if (next) {
      if (teaser) teaser.hidden = true;
      if (dot) dot.hidden = true;
      store('1');
      var target = panel.querySelector('.wa-topic') || closeBtn;
      if (target) target.focus();
    } else if (closeBtn) {
      launcher.focus();
    }
  }

  launcher.addEventListener('click', function (e) {
    e.preventDefault();
    if (open) {
      setOpen(false);
    } else {
      setOpen(true);
      track('wa_chat_open', { placement: 'launcher' });
    }
  });

  root.querySelectorAll('[data-wa-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setOpen(true);
      track('wa_chat_open', { placement: 'teaser' });
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', function () { setOpen(false); });

  if (teaserClose) {
    teaserClose.addEventListener('click', function (e) {
      e.stopPropagation();
      teaser.hidden = true;
      store('1');
      track('wa_chat_teaser_close');
    });
  }

  root.querySelectorAll('.wa-topic').forEach(function (a) {
    a.addEventListener('click', function () {
      track('wa_chat_topic', { topic: a.getAttribute('data-topic') || 'umum' });
    });
  });

  var mainCta = panel.querySelector('[data-wa-main]');
  if (mainCta) {
    mainCta.addEventListener('click', function () {
      track('wa_chat_whatsapp', { placement: 'panel' });
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && open) setOpen(false);
  });

  document.addEventListener('click', function (e) {
    if (open && !root.contains(e.target)) setOpen(false);
  });

  // Sapaan selamat datang muncul sekali per sesi.
  if (teaser && !seen()) {
    window.setTimeout(function () {
      if (open) return;
      teaser.hidden = false;
      track('wa_chat_teaser_view');
    }, 1200);
  } else if (teaser) {
    teaser.hidden = true;
    if (dot) dot.hidden = true;
  }
})();
