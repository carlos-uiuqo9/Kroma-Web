# Kroma Web

Sitio de Kroma: páginas web y logos. Se abre directo en el navegador, sin instalar nada.

## Qué editar

- `datos.js`: nombre, WhatsApp (con código de país, solo dígitos), redes, planes y precios.
- `trabajos.js`: la galería, un renglón por trabajo.
- `portada.js`: `BORRADOR`, en el bloque `EDITA AQUÍ`. Cámbialo a `false` para quitar la nota de borrador.

## Seguridad

- Cada página lleva una política (`Content-Security-Policy`) que solo deja correr código de este sitio. Por eso el código va en archivos `.js`: si se pega un `<script>` dentro del HTML, no va a funcionar.
- Las letras están en `fuentes/`. No se carga nada de otros servidores.
- Este repositorio es público. Nunca subas claves, contraseñas ni datos de clientes.
