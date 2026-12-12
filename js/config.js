/* =====================================================================
   VEGA FILMS · CONFIGURACION
   Edita SOLO este archivo para cambiar enlaces, showreel, proyectos y
   formulario. Los textos del sitio estan directamente en index.html.
   ===================================================================== */
window.VEGA_CONFIG = {

  /* --- Color de acento (botones, detalles, titulos pequenos) ---
     Opciones: "ambar" (calido, como las fachadas de Mompox), "blanco" (todo monocromo),
               "azul" (acero), "cobre", o cualquier color en hexadecimal, ej. "#5BB6A6" */
  acento: "ambar",

  /* --- Contacto --- */
  correo: "tucorreo@ejemplo.com",          // tu correo real
  whatsapp: "",                             // solo numeros con codigo de pais, ej. "573001234567" (vacio = oculto)

  /* --- Redes (pega la URL completa; si la dejas vacia el boton aparece apagado) --- */
  redes: {
    instagram: "",   // ej. "https://instagram.com/tuusuario"
    youtube:   "",   // ej. "https://youtube.com/@tucanal"
    tiktok:    "",   // ej. "https://tiktok.com/@tuusuario"
    vimeo:     ""
  },

  /* --- Showreel: enlace de YouTube, Vimeo o un archivo .mp4 (vacio = muestra "proximamente") --- */
  showreel: "",

  /* --- Fondo en video de la portada (opcional, .mp4 corto y liviano) --- */
  heroVideo: "",

  /* --- Tu foto en "Sobre mi" (opcional) --- */
  fotoSobreMi: "",

  /* --- Formulario de contacto ---
     Un sitio estatico no puede enviar correos solo. Opciones:
     1) Dejar vacio: al enviar se abre tu correo con el mensaje listo.
     2) Pegar un enlace de Formspree (formspree.io) o similar: el mensaje llega a tu correo sin salir del sitio. */
  formularioEndpoint: "",

  /* --- Proyectos de la galeria ---
     categoria: documental | drones | fotografia | color
     imagen: ruta de la miniatura (vacio = fondo de ejemplo)
     video: enlace de YouTube/Vimeo/.mp4 (opcional, se abre al hacer clic)
     destacado: true = tarjeta ancha */
  proyectos: [
    { titulo: "Mompox — Cine documental", categoria: "documental", etiqueta: "Cine documental",
      descripcion: "El pueblo detenido en el tiempo, contado con dron, cámara y narración.",
      imagen: "", video: "", destacado: true },
    { titulo: "Tomas aéreas", categoria: "drones", etiqueta: "FPV / Drones",
      descripcion: "Perspectivas aéreas cinematográficas con DJI Flip.",
      imagen: "", video: "" },
    { titulo: "Fotografía de lugares", categoria: "fotografia", etiqueta: "Fotografía",
      descripcion: "Luz natural, arquitectura y paisaje.",
      imagen: "", video: "" },
    { titulo: "Antes y después del color", categoria: "color", etiqueta: "Color Grading",
      descripcion: "Corrección y etalonaje con estilo cinematográfico.",
      imagen: "", video: "" },
    { titulo: "Tomas 360°", categoria: "drones", etiqueta: "FPV / Drones",
      descripcion: "Encuadres libres y perspectivas inmersivas con Insta360 X4 Air.",
      imagen: "", video: "" }
  ]
};
