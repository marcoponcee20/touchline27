# TOUCHLINE 27 | Football Director

Simulador de gestión futbolística en español con modo carrera, partidos rápidos y guardado en Firebase.

Web: https://touchline27-e1610.web.app/

## Arquitectura
Frontend HTML, CSS y JavaScript clásico. Firebase Authentication y Firestore proporcionan el backend gestionado. `public/js` separa núcleo, escenas, carrera, partido rápido, integración del juego y acceso cloud. Se conserva el orden de carga y el estado compartido original; todavía no son módulos ES independientes.

## Desarrollo
Requiere Node.js 22. Ejecuta `npm install`, `npm test` y `npm run lint`. Para probar autenticación real se necesita Firebase Hosting o configurar emuladores. No se incluyen credenciales.

## Flujo Git
Crear rama desde main, realizar cambios, abrir Pull Request, revisar CI y fusionar tras aprobación. Configurar protección de main si el plan lo permite. El despliegue de Hosting requiere configurar el secreto `FIREBASE_SERVICE_ACCOUNT_TOUCHLINE27_E1610` en GitHub con una cuenta de servicio autorizada. No se despliegan reglas Firestore automáticamente. No activar producción hasta revisar el primer cambio.

## Pruebas y límites
Tests iniciales de sintaxis, recursos y configuración. No sustituyen pruebas de navegador, autenticación ni guardado. No se han migrado datos ni aplicado patrones nuevos en esta fase.
