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

## V7.0 — actualización deportiva inicial
Incluye el mando de la actualización anterior y un modelo de forma rival, ajustes tácticos según marcador, resultados de otros clubes y fatiga según táctica. El historial añade rival, temporada y jornada sin eliminar campos previos. No cambia la ruta de Firestore ni el proyecto Hosting. Las pruebas Node no sustituyen las pruebas de navegador y mando físico. Antes de desplegar, probar con cuenta separada. No incluye todavía lesiones, sanciones ni cantera.

## V8 — ampliación deportiva
Incluye cantera, disponibilidad, sanciones por acumulación de amarillas, lesiones al finalizar encuentros, progresión anual, estadísticas individuales y cambios durante pausas. Los atributos nuevos se inicializan sin regenerar futbolistas existentes. Las lesiones no ocurren en directo. Pendientes: copas, competiciones internacionales, mercado avanzado, pruebas integrales en navegador y mando físico. Ejecutar `npm test` y probar con cuenta de prueba antes de publicar. Firebase y reglas se mantienen sin cambios.

## V9
- Mercado con ofertas personalizadas y renovaciones en Oficina.
- Copas de ocho clubes en Competición; acceso internacional por clasificación a partir de media temporada. Simulación instantánea independiente de la liga, sin estadísticas individuales de copa.
- Estilos adaptables para los nuevos formularios.
- 13 pruebas unitarias/de integridad; no sustituyen pruebas de navegador, Firebase ni mando físico.
- Conserva el proyecto Firebase y el formato de guardado; probar con cuenta de prueba antes de publicar.
