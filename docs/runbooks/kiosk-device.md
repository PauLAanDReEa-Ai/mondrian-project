# Manual del dispositivo kiosco

## Objetivo

Este manual prepara una estación Neoplastix para su uso en una exposición pública. El perfil kiosco ofrece una presentación a pantalla completa, caché offline del catálogo, solicitudes de bloqueo de pantalla y reinicio tras 60 segundos de inactividad.

## Rutas y dispositivos

- ChromeOS: instala la URL HTTPS publicada como aplicación kiosco.
- Chrome de escritorio: inicia `chrome --kiosk --app=<url>` en un escritorio bloqueado.
- iPad: abre la URL publicada y activa Acceso guiado.
- Android: abre la URL publicada y utiliza el modo de bloqueo de tareas.

La pantalla completa no equivale al bloqueo del kiosco. El sistema operativo debe restringir la navegación y la salida; la página web no es una barrera de seguridad.

## Configuración y comprobación

1. Usa la URL HTTPS publicada. HTTPS es necesario para el service worker y Screen Wake Lock.
2. Abre `/kiosk/` y confirma que el control principal funciona con teclado y pantalla táctil.
3. Abre un estudio, arrastra la composición y confirma que los controles siguen siendo utilizables con un puntero táctil.
4. En DevTools > Application, confirma que el manifest y el service worker están presentes.
5. Carga el kiosco una vez con conexión, desconecta la red y recarga. La interfaz del kiosco y las variaciones del catálogo deben seguir apareciendo.
6. No toques la estación durante 60 segundos. Debe volver a la URL `/kiosk/`, respetando la ruta base.
7. Bloquea y desbloquea el dispositivo, o cambia de pestaña. Al volver a la página debe solicitar de nuevo el bloqueo de pantalla.
8. Abre `/kiosk/stats/` y confirma que solo se muestran contadores de sesión; no se guardan identificadores de visitantes.

## Si la pantalla se apaga

Conecta el dispositivo a la corriente, desactiva el ahorro de batería, desbloquéalo y vuelve a cargar `/kiosk/`. Si falta contenido offline, conecta la estación una vez para que el service worker se instale y guarde el catálogo; después repite la comprobación sin conexión.

## Responsabilidad

La persona operadora de la exposición o la persona responsable del dispositivo se encarga del acceso físico, el bloqueo del sistema operativo, la alimentación, la red y los pasos de recuperación anteriores.
