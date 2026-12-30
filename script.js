/* VEGA FILMS · comportamiento del sitio
   Las tarjetas de proyectos ya vienen en el HTML. Este archivo filtra, abre ventanas, muestra tus datos de contacto
   cuando los escribes en CONFIG y envía el formulario. */
(function () {
  'use strict';

  /* ================== CONFIGURACIÓN (edita solo este bloque) ==================
     Lo que dejes vacío ('') se oculta del sitio: no aparecen cajas vacías ni enlaces rotos. */
  var CONFIG = {
    whatsapp: '573006907107', // Solo dígitos con indicativo 57, sin espacios ni +. Ej.: '573001234567'
    correo: 'juanvega1612p@gmail.com', // Tu correo real. Ej.: 'tucorreo@dominio.com'
    web3formsKey: '',    // Clave pública de https://web3forms.com
    redes: {
      instagram: 'https://www.instagram.com/vegafilmsprod/',
      youtube: '',       // URL completa o vacío
      tiktok: ''         // URL completa o vacío
    },
    showreel: '',        // URL de YouTube/Vimeo, './assets/showreel.mp4' o vacío
    mostrarRUAS: false,  // true = muestra el código público junto al sello de Aerocivil
    ruas: 'RUAS-100-26-J7K2' // Código público. NUNCA pongas el número de serie de la aeronave.
  };
  var WA_TEXTO = 'Hola Jesús, vi tu portafolio Vega Films y quiero cotizar un proyecto.';
  /* ======================================================================== */

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var waOk = /^\d{8,15}$/.test(CONFIG.whatsapp);
  var mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONFIG.correo);
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function waUrl(text) { return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text || WA_TEXTO); }

  /* ---------- contacto: solo se muestra lo que sí configuraste ---------- */
  if (waOk) {
    var a1 = $('#waMain'); a1.href = waUrl(); a1.hidden = false;
    var a2 = $('#waFloat'); a2.href = waUrl(); a2.hidden = false;
    var a3 = $('#fWaLink'); a3.href = waUrl(); $('#fWa').hidden = false;
  }
  if (mailOk) {
    $('#mailLink').href = 'mailto:' + CONFIG.correo; $('#mailTxt').textContent = CONFIG.correo; $('#liMail').hidden = false;
    $('#fMailLink').href = 'mailto:' + CONFIG.correo; $('#fMailTxt').textContent = CONFIG.correo; $('#fMail').hidden = false;
    $('#privMail').textContent = CONFIG.correo;
  }
  var ICONS = {
    youtube: ['YouTube de Vega Films', '<rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/>'],
    tiktok: ['TikTok de Vega Films', '<path d="M14 3v11.2a3.7 3.7 0 1 1-3.7-3.7M14 3c.3 2.5 1.9 4.1 4.5 4.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>']
  };
  var extras = '';
  ['youtube', 'tiktok'].forEach(function (k) {
    var u = CONFIG.redes[k]; if (!/^https?:\/\//.test(u || '')) return;
    extras += '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer" aria-label="' + ICONS[k][0] + '"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">' + ICONS[k][1] + '</svg></a>';
  });
  if (extras) {
    $('.loc-line').insertAdjacentHTML('beforebegin', '<li class="socials">' + extras + '</li>');
    $('.foot-grid').insertAdjacentHTML('beforeend', '<div class="socials">' + extras + '</div>');
  }
  if (!/^https?:\/\//.test(CONFIG.redes.instagram || '')) { $('#liIg').hidden = true; $('#fIg').hidden = true; }
  if (CONFIG.mostrarRUAS) { var r = $('#ruas'); r.textContent = '· ' + CONFIG.ruas; r.hidden = false; }

  /* ---------- menú ---------- */
  var nav = $('#nav'), menu = $('#menu'), burger = $('#burger');
  function onScroll() { nav.classList.toggle('solid', window.scrollY > 40); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); }
  });

  /* ---------- diálogos: foco devuelto al botón que los abrió ---------- */
  var lastFocus = null;
  function openDialog(d, opener) {
    lastFocus = opener || document.activeElement;
    if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); } else d.setAttribute('open', '');
  }
  $$('dialog').forEach(function (d) {
    $$('[data-close]', d).forEach(function (b) { b.addEventListener('click', function () { d.close(); }); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () {
      if (d.id === 'dlgReel') $('#reelBody').innerHTML = '';   /* quita iframe/video: detiene el audio */
      if (d.id === 'dlgBox') $('#boxMedia').innerHTML = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
  });

  /* ---------- video: el iframe o <video> se crea solo al abrir ---------- */
  function mediaHTML(url, poster, alt) {
    var m;
    if (!url) return poster ? '<img src="' + esc(poster) + '" alt="' + esc(alt || '') + '">' : '';
    if ((m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/)))
      return '<iframe src="https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
      return '<iframe src="https://player.vimeo.com/video/' + m[1] + '?autoplay=1" title="Video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url))
      return '<video controls preload="none" playsinline poster="' + esc(poster || './assets/showreel-poster.webp') + '" src="' + esc(url) + '"></video>';
    return '';
  }

  /* ---------- showreel ---------- */
  var btnReel = $('#btnShowreel');
  btnReel.addEventListener('click', function () {
    var v = CONFIG.showreel ? mediaHTML(CONFIG.showreel, './assets/showreel-poster.webp', 'Showreel de VEGA FILMS') : '';
    $('#reelBody').innerHTML = v
      ? '<div class="dlg-media">' + v + '</div>'
      : '<div class="soon"><h3>Showreel en edición</h3><p>Explora los proyectos seleccionados mientras tanto.</p><button class="btn btn-primary" type="button" id="reelGo">Ver trabajos</button></div>';
    var go = $('#reelGo');
    if (go) go.addEventListener('click', function () {
      lastFocus = null; $('#dlgReel').close();
      $('#trabajos').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    });
    openDialog($('#dlgReel'), btnReel);
  });

  /* ---------- filtros (el mensaje vacío solo sale con 0 resultados) ---------- */
  var grid = $('#grid'), cards = $$('.card', grid), empty = $('#gridEmpty');
  $$('#filters .pill').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-f'), n = 0;
      $$('#filters .pill').forEach(function (x) { if (x === b) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
      grid.classList.toggle('filtered', f !== 'todos');
      cards.forEach(function (c) { var show = f === 'todos' || c.getAttribute('data-cat') === f; c.hidden = !show; if (show) n++; });
      empty.hidden = n > 0;
    });
  });

  /* ---------- lightbox con flechas, respeta el filtro activo ---------- */
  var box = $('#dlgBox'), idx = 0;
  function visible() { return cards.filter(function (c) { return !c.hidden; }); }
  function show(i) {
    var list = visible(); if (!list.length) return;
    idx = (i + list.length) % list.length;
    var btn = $('.card-open', list[idx]), img = $('img', btn);
    $('#boxMedia').innerHTML = mediaHTML(btn.dataset.video, img ? img.getAttribute('src') : '', img ? img.getAttribute('alt') : '');
    $('#boxTag').textContent = btn.dataset.catLabel || '';
    $('#boxTitle').textContent = btn.dataset.title || '';
    $('#boxLoc').textContent = btn.dataset.loc || '';
    $('#boxDesc').textContent = btn.dataset.desc || '';
    box.setAttribute('aria-label', btn.dataset.title || 'Proyecto');
    var one = list.length < 2; $('#boxPrev').hidden = one; $('#boxNext').hidden = one;
  }
  cards.forEach(function (c) {
    var b = $('.card-open', c);
    b.addEventListener('click', function () { show(visible().indexOf(c)); openDialog(box, b); });
  });
  $('#boxPrev').addEventListener('click', function () { show(idx - 1); });
  $('#boxNext').addEventListener('click', function () { show(idx + 1); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
  });

  /* ---------- política de datos ---------- */
  $$('[data-open-privacy]').forEach(function (b) { b.addEventListener('click', function () { openDialog($('#dlgPriv'), b); }); });

  /* ---------- Cotizar → preselecciona el tipo de proyecto ---------- */
  var tipo = $('#f-tipo');
  $$('[data-tipo]').forEach(function (b) {
    b.addEventListener('click', function () {
      tipo.value = b.getAttribute('data-tipo');
      $('#contacto').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      setTimeout(function () { $('#f-nombre').focus({ preventScroll: true }); }, 500);
    });
  });

  /* ---------- formulario (Web3Forms) ---------- */
  var form = $('#form'), st = $('#status'), send = $('#btnSend');
  function say(msg, cls, html) {
    st.className = 'status' + (cls ? ' ' + cls : '');
    if (html) st.innerHTML = html; else st.textContent = msg;
  }
  function resumen(d) {
    return 'Hola Jesús, soy ' + d.nombre + '. Quiero cotizar: ' + d.tipo +
      (d.lugar ? ' en ' + d.lugar : '') + (d.fecha ? ' (fecha tentativa: ' + d.fecha + ')' : '') + '. ' + d.mensaje +
      (d.telefono ? ' Mi contacto: ' + d.telefono : '') + ' · ' + d.correo;
  }
  function fallback(d) {
    if (waOk) return 'No pudimos enviar el formulario. Puedes <a href="' + esc(waUrl(resumen(d))) + '" target="_blank" rel="noopener noreferrer">enviar este mensaje por WhatsApp</a> y no pierdes lo que escribiste.';
    var ig = CONFIG.redes.instagram;
    return 'No pudimos enviar el formulario.' + (ig ? ' Escríbenos por <a href="' + esc(ig) + '" target="_blank" rel="noopener noreferrer">Instagram</a>.' : ' Inténtalo de nuevo en unos minutos.');
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = {
      nombre: form.nombre.value.trim(), correo: form.correo.value.trim(), telefono: form.telefono.value.trim(),
      tipo: form.tipo.value, lugar: form.lugar.value.trim(), fecha: form.fecha.value, mensaje: form.mensaje.value.trim()
    };
    ['nombre', 'correo', 'mensaje'].forEach(function (k) { form[k].classList.remove('bad'); });
    $('.consent').classList.remove('bad');
    var bad = [];
    if (!d.nombre) bad.push('nombre');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correo)) bad.push('correo');
    if (!d.mensaje) bad.push('mensaje');
    if (bad.length) { bad.forEach(function (k) { form[k].classList.add('bad'); }); form[bad[0]].focus(); return say('Revisa los campos marcados.', 'err'); }
    if (!form.autorizacion.checked) { $('.consent').classList.add('bad'); form.autorizacion.focus(); return say('Debes autorizar el tratamiento de datos para enviar.', 'err'); }
    if (form.botcheck.checked) return say('Mensaje enviado. ¡Gracias!', 'ok');

    if (!CONFIG.web3formsKey) return say('', 'err', fallback(d));
    send.disabled = true; say('Enviando...');
    var payload = {
      access_key: CONFIG.web3formsKey, subject: 'Cotización VEGA FILMS: ' + d.tipo + ' — ' + d.nombre,
      from_name: 'Sitio VEGA FILMS', name: d.nombre, email: d.correo, telefono: d.telefono, tipo_de_proyecto: d.tipo,
      lugar: d.lugar, fecha_tentativa: d.fecha, message: d.mensaje, autorizacion_ley_1581: 'Sí', botcheck: ''
    };
    fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.success) throw new Error(j.message || 'error');
      form.reset(); send.disabled = false; say('Mensaje enviado. ¡Gracias! Te respondo pronto.', 'ok');
    }).catch(function () {
      send.disabled = false; say('', 'err', fallback(d));
    });
  });
})();
