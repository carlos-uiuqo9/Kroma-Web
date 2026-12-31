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
// Ayuda después de publicar: cambios sueltos y mantención mensual
const CUIDADO=[
 {n:'Cambio suelto',antes:'desde',precio:'$9.990',cada:'por vez',pide:'pedir un cambio',
  li:['Fotos, videos, textos o precios.','Te decimos el valor antes de hacerlo.','Sin compromiso mensual.']},
 {n:'Mantención',antes:'',precio:'$14.990',cada:'al mes',pide:'la mantención mensual',
  li:['Hasta 2 cambios chicos cada mes.','Una copia de respaldo al mes.','Aviso si tu página se cae.']},
 {n:'Mantención y monitoreo',antes:'',precio:'$29.990',cada:'al mes',pide:'la mantención con monitoreo',
  li:['Hasta 5 cambios chicos cada mes.','Una copia de respaldo por semana y aviso de caídas.','Revisión de seguridad cada mes, con un informe corto.','Si alguien se mete, recuperamos la página desde el respaldo.']}];
// Situaciones que elige el cliente: botón, respuesta, opción sugerida (0, 1 o 2) y cómo sale en el mensaje
const CASOS=[
 ['Agregar fotos','Nos mandas las fotos, las dejamos con el peso justo y las ponemos donde quieras.',0,'agregar fotos'],
 ['Subir un video','Nos mandas el archivo o el enlace y lo ubicamos en tu página sin que la haga lenta.',0,'subir un video'],
 ['Cambiar textos o precios','Nos escribes qué dice hoy y qué debe decir. Si cambias algo todos los meses, te conviene la mantención.',1,'cambiar textos o precios'],
 ['Algo dejó de funcionar','Revisamos qué pasó, te contamos cuánto cuesta y lo arreglamos.',0,'revisar algo que dejó de funcionar'],
 ['Alguien se metió','Cerramos la entrada, cambiamos las claves contigo y recuperamos la página desde el respaldo que exista.',2,'recuperar mi página porque alguien se metió']];
