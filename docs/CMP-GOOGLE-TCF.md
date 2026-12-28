# Preparación para una CMP certificada por Google (TCF)

**Estado actual:** no hay CMP configurada. La versión indexable incluye la etiqueta oficial de AdSense para verificación, además de metaetiqueta y ads.txt; puede contactar con Google. Las demos con `SITE_INDEXABLE=false` omiten el script externo. No se afirma que la versión publicada esté libre de cookies o publicidad hasta comprobar la configuración real de la cuenta y el comportamiento en el navegador. No activar anuncios sin resolver el consentimiento.

## Qué está preparado
- `src/data/consent.js`: interruptor `enabled` (false), `provider` y `scriptUrl` (null).
- `src/components/ConsentSlot.astro`: si `enabled` es true y `scriptUrl` es una URL https, la inserta **la primera en `<head>`**. Si no, no renderiza nada.
- Pie de página: si `enabled` es true aparece un botón «Preferencias de cookies» (`data-cmp-open`, traducido a los 6 idiomas) para que la CMP lo enlace a su panel de preferencias.
- `scripts/check-privacy.mjs`: comprueba estáticamente el código y permite la etiqueta oficial de AdSense. No sustituye una auditoría de red o de cookies del navegador.

## Pasos pendientes (antes de activar publicidad)
1. Elegir una CMP de la lista de CMP certificadas por Google (compatible con TCF) y contratarla. Comprobar en la documentación vigente de Google los requisitos para el EEE, Reino Unido y Suiza.
2. Configurarla con los idiomas del sitio (es, en, pt-BR, de, fr, hi) y sus textos.
3. Rellenar `consent.js` con su script oficial, poner `enabled: true`, y adaptar `check-privacy.mjs` (la comprobación de `enabled` pasará a exigir la URL del proveedor concreto).
4. Solo entonces añadir scripts de medición o publicidad, **condicionados al consentimiento** (ninguna cookie no esencial antes de aceptar).
5. Actualizar la política de privacidad y la de cookies (tabla de cookies: nombre, proveedor, finalidad, duración) y poner `LEGAL.status` a `final` solo tras revisarlas.
6. Probar en un navegador limpio (sin consentimiento: cero cookies y cero peticiones a terceros; tras aceptar/rechazar: comportamiento correcto; revocación desde el pie de página).
