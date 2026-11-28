NexusMusic — Reference Edition

Portada reconstruida desde cero siguiendo las capturas. /android es la nueva página de descarga. /features conserva las secciones extensas anteriores (planes, comparaciones, notas, enlaces, etc.). /listen usa Firebase Auth y conserva los IDs y lógica del reproductor. /login, /profile y /docs rediseñados.

Vercel: Other, Node.js 22.x, npm install, npm run build, Output public. Las rutas no necesitan .html. Habilita Google y Email/Password en Firebase Authentication y autoriza tu dominio. NEXUS_API_KEY debe ser una clave nueva, privada, en variables de entorno. Revisa security/firestore-create.patch antes de modificar las reglas compartidas. No se requiere reemplazarlas para probar el diseño.

Las capturas son las tres imágenes reales disponibles en el ZIP original, no imágenes de otra aplicación. La autenticación real y los proveedores musicales requieren prueba en el despliegue. No se ha podido validar el aspecto con Chromium en este entorno.
