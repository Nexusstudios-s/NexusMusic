NexusMusic · Continuous Edition

Reproducción persistente en la misma pestaña al usar los enlaces internos desde el reproductor. El motor original no se recrea. Mini reproductor con portada, título, artista, pausa, anterior, siguiente y barra de progreso. Para YouTube el vídeo original queda visible en un panel reservado. Al recargar, cerrar la pestaña, salir de la web o navegar con una transición de documento completa, la reproducción se detiene. En móviles el sistema puede suspender la pestaña.

Las páginas internas se muestran en un marco del mismo origen mientras la reproducción está activa. Vercel permite únicamente marcos del mismo origen (SAMEORIGIN / frame-ancestors 'self'), no marcos externos. No se requieren reglas de Firebase nuevas. Mantén npm run build y public en Vercel.

Discord: vuelve a descargar discord-companion.zip desde el reproductor o usa discord-bridge/ del proyecto. Cierra el asistente viejo, ejecuta npm install y npm start; si instalaste el servicio en Linux, bash install-linux.sh actualiza el servicio. En Windows usa install-windows.ps1. El asistente conserva el origen oficial y el puerto local. La portada original compatible se intenta primero y luego la miniatura del vídeo si corresponde. Discord decide si renderiza el recurso; no se envían tokens ni URLs privadas. Las pruebas RPC utilizan un cliente simulado, no Discord real.
