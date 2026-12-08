# Profe+ · Control docente (v1.6.0 · Etapa 7)

App web instalable (PWA) para docentes de bachillerato: pase de lista y participación, calificaciones, acta, tutoría,
impresión de listas y formatos, planeaciones y más. Es la versión para vender de **Escuadra v1.50.1**, sin datos de
ningún plantel ni docente.

## Nuevo en la Etapa 7 (v1.6.0)
- **RH · Módulo V completo** («Maneja nómina y compensaciones del talento humano», 6° semestre): programa oficial en `programa-rh.js`,
  contenido en `rh5s1.js` (nómina ordinaria, 128 h) y `rh5s2.js` (nómina extraordinaria, 64 h). Con esto RH tiene sus 5 módulos.
- **Cifras del año** (UMA, salario mínimo, ISR, subsidio, IMSS) en el objeto `C26` al inicio de `rh5s1.js` y `rh5s2.js`: actualizarlas cada enero.
- `ayuda/manual-profeplus-etapa7.pdf`. Prueba nueva: `t208`.

## Nuevo en la Etapa 6 (v1.5.0)
- **RH · Módulo IV completo** («Evalúa el desempeño del talento humano», 5° semestre): programa oficial en `programa-rh.js`,
  contenido en `rh4s1.js` (gestión de la evaluación, 112 h) y `rh4s2.js` (medición del desempeño, 80 h):
  24 temas, 68 clases hora por hora, 144 preguntas, 10 generadores, ideas, casos, figuras y proyectos.
- `ayuda/manual-profeplus-etapa6.pdf`. Prueba nueva: `t207`.

## Nuevo en la Etapa 5 (v1.4.0)
- **RH · Módulo III completo** («Implementa plan de desarrollo del talento humano», 4° semestre): programa oficial en `programa-rh.js`,
  contenido en `rh3s1.js` (capacitación, 160 h) y `rh3s2.js` (condiciones de trabajo saludables, 112 h):
  24 temas, 82 clases hora por hora, 144 preguntas, 10 generadores, ideas, casos y proyectos.
- `ayuda/manual-profeplus-etapa5.pdf`. Prueba nueva: `t206`.
- Aclaración: los grupos de módulo creados en la app ya traen los submódulos **de corrido** entre parciales (Grupo → «Los submódulos
  siguen de corrido»); lo que no cabe en un parcial sigue en el siguiente.

## Nuevo en la Etapa 4 (v1.3.0)
- **RH · Módulo II completo** («Integra el talento humano en la organización», 3er semestre): programa oficial en `programa-rh.js`,
  contenido en `rh2s1.js` (reclutamiento, selección y contratación, 144 h) y `rh2s2.js` (inducción y permanencia, 128 h):
  24 temas, 81 clases hora por hora, 144 preguntas, 10 generadores, ideas, casos y proyectos.
- `ayuda/manual-profeplus-etapa4.pdf`. Prueba nueva: `t205`.

## Nuevo en la Etapa 3 (v1.2.0)
- **Varias carreras**: paquete *Técnico en Administración de Recursos Humanos* (casilla en Ajustes, apagado por omisión) con sus 5 módulos.
  Internamente sus módulos son `rI`…`rV` (en pantalla «Módulo I»…«V»); programa oficial en `programa-rh.js`
  (clave 3042100007-23, 2ª ed.). Funciones: `E.CARRERAS`, `E.modNum`, `E.carreraMod`, `E.modsCarrera`, `E.fuenteMod`, `E.carreraDe`.
- **Módulo I de RH completo** (al nivel de Mecatrónica): `rh1s1.js` (Ejecuta procedimientos administrativos, 160 h) y `rh1s2.js`
  (Gestiona documentación, 112 h): 24 temas, 82 clases hora por hora, 144 preguntas, 10 generadores, ideas, casos y los 2 proyectos oficiales.
- Las secciones exclusivas de Mecatrónica (FreeCAD, Normas, Seguridad, Simuladores, Inventario) solo se ven con ese paquete.
- `ayuda/manual-profeplus-etapa3.pdf`. Pruebas nuevas: `t203` (arquitectura) y `t204` (contenido de RH).

## v1.1.1
- Logo e ícono nuevos (tabla con P+ y estrella con palomita): `icon-512/192/apple-180`, `icon-maskable-512`, `favicon-32`, `logo-marca` (barra lateral) y `logo-profeplus.jpg` (logo completo para impresos y publicidad).

## Nuevo en la Etapa 2 (v1.1.0)
- **4° semestre con el Modelo Educativo 2025**: Pensamiento matemático IV, CNEyT IV (El poder de la química),
  Conciencia histórica I (Coordenadas de la Historia), Inglés IV (A2+), Ciencias sociales III y Módulo profesional III.
  Los grupos creados con los nombres del MCCEMS 2023 se actualizan solos.
- **Mi materia** (menú → Para la clase): para PM IV, CNEyT IV, Conciencia histórica I e Inglés IV, por parcial:
  3 temas para proyectar, examen con versiones A y B y su clave (banco de 40 preguntas por parcial; en matemáticas y
  química los problemas cambian de datos) y planeación base editable para imprimir.
- Contenido en `c4-pm4.js`, `c4-cn4.js`, `c4-ch1.js`, `c4-ing4.js`; generadores en `c4-gen.js`; pantalla en `materia.js`.
- `ayuda/manual-profeplus-etapa2.pdf`: manual de esta etapa. Prueba nueva: `pruebas/t201.mjs`.

## Etapa 1 (v1.0.0)
- **Asistente de bienvenida** (primer uso): docente, plantel, C.C.T., director(a), entidad, municipio, receso, **logo de la
  escuela** (sale en cada hoja impresa y en los Word), mínimo aprobatorio de módulos, paquetes y fechas de los parciales.
- **Paquetes de materias con casillas** (Ajustes → Paquetes de materias):
  - *4° semestre · Bachillerato tecnológico* (encendido): desde la v1.1.0 con el Modelo Educativo 2025 (ver arriba).
  - *Técnico en Mecatrónica* (apagado): todo el contenido de Escuadra (Módulos I a V). Apagado, sus secciones no salen en el menú.
- **Grupos por asignatura o por módulo**: asignaturas se aprueban con **6** (fijo); módulos con el mínimo del maestro
  (6, 7 u 8). Con 3 parciales hay que juntar 3 veces el mínimo. Semáforo, «Para aprobar», consejo y avisos usan el del grupo.
- **Datos propios**: base local `profeplus` y tabla `profeplus_docs` en Supabase (no choca con Escuadra en el mismo navegador).
  Los respaldos de Escuadra se pueden restaurar en Profe+.
- **Receso configurable** (antes fijo 10:00–10:30).
- **Modo demostración** con escuela, logo y alumnos ficticios.
- Se quitaron Expo de la carrera y Muestra Profesiográfica (eran de un plantel) y todos los nombres y datos del plantel original.

## Archivos
- `index.html`, `profeplus.min.js` (se arma con `node armar.mjs` después de `npm i esbuild`), `config.js` (tu Supabase), `sw.js`.
- `schema.sql` (obligatorio si usas la nube), `schema-fotos.sql` (fotos de evidencias), `schema-encuesta.sql` (encuesta anónima).
- `ayuda/manual-profeplus.pdf` (Etapa 1) y `ayuda/manual-profeplus-etapa2.pdf` (Etapa 2).
- `pruebas/`: pruebas automáticas (`npm install --prefix pruebas playwright && npx --prefix pruebas playwright install chromium && node pruebas/correr.mjs`).

## Pendiente para siguientes etapas
- Contenido de clase para Ciencias sociales III y para otros semestres.
- RH: contenido del Módulo V (nómina). Laboratorista Ambiental (buscar el programa «-23»).
- Adaptar a cualquier carrera: test de vida y carrera, cuestionario de confianza, dinámicas/retos, frases, «Para mí como profe».
- Confirmar con la academia la tabla oficial completa de Pensamiento matemático IV.
- Suscripción, cuentas por maestro o plantel y Supabase incluido.
- Rehacer las capturas de la ayuda en la app (aún muestran el aspecto de Escuadra).
