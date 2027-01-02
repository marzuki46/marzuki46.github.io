(function () {
  var form = document.getElementById('wa-form');
  if (!form) return;
  var number = '6282213028718';

  function value(id) {
    var el = document.getElementById(id);
    return el ? el.value.replace(/\s+/g, ' ').trim() : '';
  }

  form.addEventListener('submit', function () {
    var name = value('wf-name');
    var phone = value('wf-phone');
    var service = value('wf-service');
    var city = value('wf-city');
    var message = document.getElementById('wf-message') ? document.getElementById('wf-message').value.trim() : '';

    if (!name || !service || !message) return;

    var lines = ['Halo Mas Juki, saya ingin konsultasi.', '', 'Nama: ' + name];
    if (phone) lines.push('WhatsApp: ' + phone);
    lines.push('Layanan: ' + service);
    if (city) lines.push('Kota/domisili: ' + city);
    lines.push('', 'Kebutuhan atau kendala:', message);

    var hidden = document.getElementById('wf-text');
    if (hidden) hidden.value = lines.join('\n');
    form.setAttribute('action', 'https://wa.me/' + number);

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'wa_form_submit', service: service });
  });
})();
