/* VEGA FILMS · comportamiento del sitio (no necesitas editar este archivo) */
(function () {
  'use strict';
  var C = window.VEGA_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;


  /* ---------- color de acento ---------- */
  var TEMAS = { ambar: '#E0A33E', blanco: '#F2F2F2', azul: '#7FA6C9', cobre: '#C8754B' };
  function aplicarTema(v) {
    var hex = TEMAS[v] || v || TEMAS.ambar; if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) hex = TEMAS.ambar;
    if (hex.length === 4) hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    var r = parseInt(hex.substr(1, 2), 16), g = parseInt(hex.substr(3, 2), 16), b = parseInt(hex.substr(5, 2), 16);
    var lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255, k = 0.84, st = document.documentElement.style;
    st.setProperty('--accent', hex); st.setProperty('--accent-rgb', r + ',' + g + ',' + b);
    st.setProperty('--accent-d', 'rgb(' + Math.round(r * k) + ',' + Math.round(g * k) + ',' + Math.round(b * k) + ')');
    st.setProperty('--on-accent', lum > 0.5 ? '#0a0a0a' : '#ffffff');
  }
  window.VEGA_setTheme = aplicarTema; aplicarTema(C.acento);

  /* año del pie */
  $('#year').textContent = new Date().getFullYear();

  /* ---------- aparición al hacer scroll ---------- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  function watch(el) { if (io && !reduce) io.observe(el); else el.classList.add('in'); }
  $$('.reveal').forEach(watch);

  /* ---------- navegación ---------- */
  var nav = $('#nav'), menu = $('#menu'), burger = $('#burger');
  function onScroll() { nav.classList.toggle('solid', window.scrollY > 40); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });
  if (io) {
    var links = $$('.menu a[href^="#"]:not(.menu-cta)');
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (l) { l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['trabajos', 'sobre-mi', 'contacto'].forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }

  /* ---------- video de fondo opcional ---------- */
  var hv = $('#heroVideo');
  if (C.heroVideo && hv && !reduce) {
    hv.src = C.heroVideo; hv.addEventListener('canplay', function () { hv.classList.add('on'); hv.play().catch(function () {}); });
    hv.load();
  }

  /* ---------- foto de sobre mí ---------- */
  if (C.fotoSobreMi) {
    var ap = $('#aboutPhoto'); ap.innerHTML = '<img src="' + esc(C.fotoSobreMi) + '" alt="Jesús Antonio Vega Ortega" loading="lazy">';
  }

  /* ---------- ventana (showreel / proyecto) ---------- */
  var dlg = $('#dlg'), body = $('#dlgBody');
  function embed(url) {
    if (!url) return '';
    var m;
    if ((m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/)))
      return '<iframe src="https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
      return '<iframe src="https://player.vimeo.com/video/' + m[1] + '?autoplay=1" title="Video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url))
      return '<video src="' + esc(url) + '" controls autoplay playsinline></video>';
    return '<div class="soon"><a class="btn btn-red" target="_blank" rel="noopener" href="' + esc(url) + '">Abrir video</a></div>';
  }
  function openDlg(html) {
    body.innerHTML = html;
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
  }
  function closeDlg() { if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); body.innerHTML = ''; }
  $('#dlgX').addEventListener('click', closeDlg);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDlg(); });
  dlg.addEventListener('close', function () { body.innerHTML = ''; });

  $('#btnShowreel').addEventListener('click', function () {
    var v = embed(C.showreel);
    openDlg(v ? '<div class="dlg-media">' + v + '</div><div class="dlg-info"><span class="tag">Showreel</span><h3>Vega Films · Showreel</h3></div>'
      : '<div class="soon"><span class="tag">Showreel</span><h3>Próximamente</h3><p>Agrega el enlace de tu showreel en <b>js/config.js</b> (campo <b>showreel</b>) y aparecerá aquí.</p></div>');
  });

  /* ---------- galería de proyectos ---------- */
  var grid = $('#grid'), P = C.proyectos || [];
  grid.innerHTML = P.map(function (p, i) {
    var media = p.imagen ? '<img class="media" loading="lazy" src="' + esc(p.imagen) + '" alt="' + esc(p.titulo) + '">'
      : '<div class="media ph"><svg viewBox="0 0 1000 1000" aria-hidden="true"><use href="#sol"/></svg></div>';
    var play = p.video ? '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>' : '';
    return '<button type="button" class="card cat-' + esc(p.categoria) + (p.destacado ? ' wide' : '') + ' reveal" data-cat="' + esc(p.categoria) + '" data-i="' + i + '" aria-label="Ver ' + esc(p.titulo) + '">' +
      media + '<span class="ov"></span>' + play + '<span class="txt"><span class="tag">' + esc(p.etiqueta || p.categoria) + '</span><h3>' + esc(p.titulo) + '</h3><span class="more">Ver proyecto →</span></span></button>';
  }).join('');
  $$('.card', grid).forEach(function (c) {
    watch(c);
    c.addEventListener('click', function () {
      var p = P[+c.getAttribute('data-i')], v = embed(p.video);
      var m = v || (p.imagen ? '<img src="' + esc(p.imagen) + '" alt="' + esc(p.titulo) + '">' : '<div class="media ph cat-' + esc(p.categoria) + '" style="position:absolute;inset:0"><svg viewBox="0 0 1000 1000" aria-hidden="true"><use href="#sol"/></svg></div>');
      openDlg('<div class="dlg-media">' + m + '</div><div class="dlg-info"><span class="tag">' + esc(p.etiqueta || p.categoria) + '</span><h3>' + esc(p.titulo) + '</h3><p>' + esc(p.descripcion || '') + '</p></div>');
    });
  });
  $$('.chip').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-f');
      $$('.chip').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      grid.classList.toggle('filtered', f !== 'todos');
      $$('.card', grid).forEach(function (c) { var show = f === 'todos' || c.getAttribute('data-cat') === f; c.classList.toggle('hide', !show); if (show) c.classList.add('in'); });
    });
  });

  /* ---------- enlaces de contacto ---------- */
  var R = C.redes || {}, L = [];
  L.push({ n: 'Correo', u: C.correo ? 'mailto:' + C.correo : '', s: C.correo || '' });
  if (C.whatsapp) L.push({ n: 'WhatsApp', u: 'https://wa.me/' + String(C.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent('Hola Jesús, vi tu sitio de Vega Films y quiero cotizar un proyecto.'), s: 'Escríbeme' });
  [['Instagram', 'instagram'], ['YouTube', 'youtube'], ['TikTok', 'tiktok'], ['Vimeo', 'vimeo']].forEach(function (x) { L.push({ n: x[0], u: R[x[1]] || '', s: R[x[1]] ? 'Abrir' : 'Agrega tu enlace en js/config.js', off: !R[x[1]] }); });
  $('#links').innerHTML = L.map(function (l) {
    return '<li><a ' + (l.off ? 'class="off" href="#contacto" aria-disabled="true"' : 'href="' + esc(l.u) + '" ' + (/^mailto:/.test(l.u) ? '' : 'target="_blank" rel="noopener"')) + '><span>' + esc(l.n) + '</span><small>' + esc(l.s) + '</small></a></li>';
  }).join('');
  $$('#links a.off').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); }); });

  /* ---------- formulario ---------- */
  var form = $('#form'), st = $('#status');
  function say(msg, cls) { st.textContent = msg; st.className = 'status' + (cls ? ' ' + cls : ''); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = { nombre: form.nombre.value.trim(), correo: form.correo.value.trim(), tipo: form.tipo.value, mensaje: form.mensaje.value.trim() };
    ['nombre', 'correo', 'mensaje'].forEach(function (k) { form[k].classList.remove('bad'); });
    var bad = []; if (!d.nombre) bad.push('nombre'); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correo)) bad.push('correo'); if (!d.mensaje) bad.push('mensaje');
    if (bad.length) { bad.forEach(function (k) { form[k].classList.add('bad'); }); form[bad[0]].focus(); return say('Revisa los campos marcados.', 'err'); }
    if (form._gotcha.value) return say('Mensaje enviado. ¡Gracias!', 'ok');
    if (C.formularioEndpoint) {
      say('Enviando…');
      fetch(C.formularioEndpoint, { method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
        .then(function (r) { if (!r.ok) throw 0; form.reset(); say('Mensaje enviado. ¡Gracias! Te respondo pronto.', 'ok'); })
        .catch(function () { say('No se pudo enviar. Escríbeme directamente a ' + (C.correo || 'mi correo') + '.', 'err'); });
    } else {
      var asunto = 'Proyecto: ' + d.tipo + ' — ' + d.nombre, cuerpo = d.mensaje + '\n\n— ' + d.nombre + ' (' + d.correo + ')';
      window.location.href = 'mailto:' + (C.correo || '') + '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
      say('Se abrió tu programa de correo con el mensaje listo. Si no se abrió, escribe a ' + (C.correo || 'mi correo') + '.', 'ok');
    }
  });
})();
