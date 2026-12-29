/* ===== EDITA AQUÍ: se usa en todas las páginas ===== */
const MARCA='Kroma';          // nombre de tu negocio
const WHATSAPP='';               // con código de país, solo números
const REDES={                    // pega aquí el enlace de cada perfil
 instagram:'',
 facebook:'',
 tiktok:''};
const PRECIO_LOGO={solo:'$39.990',pagina:'$29.990'}; // logo solo, y logo pedido junto con una página
const MONEDA='CLP';
// Planes: nombre, precio y lo que trae cada uno
const PLANES=[
 {n:'Básico',tag:'Una página',precio:'$99.990 – $149.990',para:'Para emprendimientos que necesitan presentarse en internet y recibir mensajes de clientes.',
  li:['Todo en una página: quién eres, qué ofreces y cómo contactarte.','Se ve bien en celular, tableta y computador.','Botón de WhatsApp, mapa, horario y redes sociales.','Configuración básica para aparecer en Google.'],
  no:'más páginas, redacción de textos o formularios especiales.'},
 {n:'Intermedio',tag:'Sitio completo',precio:'$199.990 – $299.990',para:'Para negocios con varios servicios que explicar o trabajos que mostrar.',
  li:['Todo lo del Básico, en hasta 5 páginas con menú.','Diseño con los colores y el logo de tu marca.','Galería de fotos o trabajos realizados.','Formulario de contacto y hasta 2 rondas de cambios.'],
  no:'tienda, pagos en línea o reservas.'},
 {n:'Avanzado',tag:'Ventas y reservas',precio:'$399.990 – $599.990',para:'Para negocios que quieren vender o agendar clientes desde su página.',
  li:['Todo lo del Intermedio.','Tienda con catálogo, carrito y pagos en línea.','Reservas o citas desde la página.','Panel para editar tu contenido y ver tus visitas.'],
  no:'modelar tus productos en 3D, conexión con inventario, facturación u otros sistemas.'}];
