NexusMusic — Community Edition

Basado en landing(1).zip, conserva rutas, API, Firebase, login primero, biblioteca y funcionalidades existentes.

Para Vercel: Other, Node 22, npm install, npm run build, salida public.
Vista previa local: npm run preview. Las API requieren el despliegue Vercel; el servidor local solo sirve archivos estáticos.

IMPORTANTE: activar foro y perfil ampliado siguiendo security/COMUNIDAD-LEEME.txt. No reemplaces las reglas de Nexus Forge sin revisarlas. No cambies firebase-web-config.js si quieres usar las mismas cuentas.

Cambios: diseño del reproductor ocupa el alto útil completo; avatar real de Firestore/Authentication; tema dinámico de portada más visible; nuevos SVG de marca, perfil ampliado con descripción y actividad opcional; 4 temas de sitio y 12 colores; foro oficial en Android con comentarios en tiempo real; documentación ampliada y política actualizada; efecto onda al pulsar botones. Se conservan los ajustes propios del reproductor.

Pruebas: npm test, npm run build. La prueba visual aislada de Chromium usó HTML/CSS local y una sesión simulada, no Firebase ni música real. La navegación del navegador de prueba está restringida. Verifica producción con las reglas de Firebase publicadas.
