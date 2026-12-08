/* Profe+ · Programa de la carrera Técnico en Administración de Recursos Humanos (v1.2.0).
   SEP/SEMS/COSFAC, clave 3042100007-23, 2ª ed., julio 2024. Los módulos se guardan en el mismo catálogo E.PROGRAMA.modulos
   con claves rI…rV (así todo lo que funciona por módulo sirve para las dos carreras) y se muestran como «Módulo I»…«Módulo V».
   Módulos I a V completos (actividades clave, desarrollos literales del programa, productos y criterios). */
(function () {
  'use strict';
  const E = window.E;
  const FUENTE_RH = 'Programa de estudios Técnico en Administración de Recursos Humanos, SEP/SEMS/COSFAC, clave 3042100007-23, 2ª ed., julio 2024';
  E.CARRERAS = {
    mec: { k: 'mec', nombre: 'Técnico en Mecatrónica', clave: '3071300008-23', fuente: E.FUENTE_PROGRAMA, mods: ['I', 'II', 'III', 'IV', 'V'] },
    rh: { k: 'rh', nombre: 'Técnico en Administración de Recursos Humanos', clave: '3042100007-23', fuente: FUENTE_RH, mods: ['rI', 'rII', 'rIII', 'rIV', 'rV'] }
  };
  // 'rIII' → 'III' · 'II' → 'II'
  E.modNum = k => String(k || '').replace(/^r(?=[IVX])/, '');
  E.carreraMod = k => /^r[IVX]/.test(String(k || '')) ? 'rh' : 'mec';
  E.modsCarrera = c => (E.CARRERAS[c] || E.CARRERAS.mec).mods.slice();
  E.fuenteMod = k => (E.CARRERAS[E.carreraMod(k)] || E.CARRERAS.mec).fuente;
  E.carreraNombre = k => (E.CARRERAS[E.carreraMod(k)] || E.CARRERAS.mec).nombre;
  // nombre de la carrera de un grupo de módulo ('' si es de asignatura)
  E.carreraDe = g => (g && g.modulo) ? E.carreraNombre(g.modulo) : '';

  const SINCO = ['2111 Administradores y especialistas en recursos humanos y sistemas de gestión', '2511 Auxiliares en administración, mercadotecnia, comercialización y comercio exterior', '3115 Trabajadores de apoyo en actividades administrativas diversas'];
  const SCIAN = ['561110 Servicios de administración de negocios'];

  Object.assign(E.PROGRAMA.modulos, {
    rI: {
      nombre: 'Gestiona trámites administrativos del área de recursos humanos', horas: 272, semestre: 2, pag: 12, carrera: 'rh',
      resultados: ['Gestionar trámites administrativos del área de recursos humanos', 'Ejecutar procedimientos administrativos del área de recursos humanos', 'Gestionar documentación del área de recursos humanos'],
      sinco: SINCO.concat(['3131 Trabajadores de archivo y correspondencia']), scian: SCIAN,
      fuentes: [
        'Chiavenato, I. (2007). Administración de Recursos Humanos (8ª ed.). McGraw-Hill.',
        'Decenzo, D. A. y Robbins, S. P. (2001). Administración de recursos humanos. Limusa.',
        'Domínguez, C. (2000). Documentación: teoría y práctica (4ª ed.). McGraw-Hill/Interamericana de México.',
        'Kaplan, R. S. y Norton, D. (2004). Cómo utilizar el cuadro de mando integral para implantar y gestionar su estrategia. Gestión.',
        'Cruz Mundet, J. R. (2012). Archivística. Gestión de documentos y administración de archivos. Alianza Editorial.',
        'Mondy, R. W. (2010). Administración de recursos humanos (11ª ed.). Pearson Educación.',
        'Werther, W. y Davis, K. (2014). Administración de recursos humanos. Gestión del capital humano (7ª ed.). McGraw-Hill.',
        'Universidad Católica Boliviana San Pablo (2007). Importancia de la planificación de recursos humanos en la empresa. Redalyc.',
        'Norma ISO 9001:2015. Sistemas de gestión de la calidad (control de la información documentada).',
        'Ley de Archivos de la Ciudad de México (Gaceta Oficial, 18 de noviembre de 2020). En el ámbito federal rige la Ley General de Archivos (DOF 15/06/2018).'
      ],
      sub: {
        '1': {
          nombre: 'Ejecuta procedimientos administrativos del área de recursos humanos', horas: 160,
          ac: [
            {
              titulo: 'Realiza actividades administrativas del área de recursos humanos', pag: 20, ev: 'D',
              desempeno: 'La ejecución de actividades generales y específicas del área de recursos humanos', instrD: 'GO', instr: 'GO',
              desarrollo: [
                'Identifica a la organización como un ente sostenible reconociendo sus principios en la visión, misión, filosofía, objetivos, política, estructura organizacional, funciones de las áreas y su interrelación entre ellas, así como, recursos de la organización y la responsabilidad y conciencia social; utilizando las Tecnologías de la Información y la comunicación (TIC) y actuando con ética profesional.',
                'Asiste en las funciones generales y específicas del área de recursos humanos, reconociendo su importancia y objetivos dentro de la organización, procurando condiciones de trabajo saludables con habilidades para la comunicación efectiva, trabajo en equipo y colaboración con los miembros de la organización.'
              ],
              criterios: ['Explica la misión, visión, valores, objetivos y políticas de la organización', 'Interpreta el organigrama: áreas, niveles, líneas de autoridad y comunicación', 'Describe las funciones generales y específicas del área de recursos humanos', 'Realiza la actividad asignada siguiendo el procedimiento y en el tiempo acordado', 'Se comunica con respeto y claridad y colabora con su equipo', 'Actúa con ética profesional y cuida la información de las personas']
            },
            {
              titulo: 'Realiza actividades de planeación y organización de procedimientos administrativos', pag: 21, ev: 'P',
              producto: 'El proyecto de planeación estratégica de una empresa, elaborado con los elementos de planeación y organización', instr: 'LC',
              desarrollo: [
                'Diagnostica cómo se llevan a cabo los procesos administrativos del área de recursos humanos, considerando los objetivos y políticas de la organización, empleando técnicas de recolección de datos, reportes, informes, entre otros mediante la comunicación y trabajo en equipo y colaboración, utilizando las TIC con economía ecológica como principio precautorio.',
                'Analiza los resultados del diagnóstico, utilizando la matriz FODA, diagrama de Ishikawa, entre otros, que le permitan sugerir propuestas creativas con mentalidad de crecimiento para la resolución de problemas y mejora de procesos del área de recursos humanos.',
                'Participa en la elaboración del plan de acción, considerando el análisis de los resultados del diagnóstico y los objetivos estratégicos, definiendo estrategias y tareas para el logro de objetivos promoviendo la optimización de los recursos, colaborando y trabajando en equipo, utilizando las TIC, con una mentalidad de crecimiento.',
                'Apoya en la definición de procesos y procedimientos, funciones de las áreas, actividades del área de recursos humanos y líneas de comunicación, asignando responsabilidades y delegando tareas, de acuerdo con la estructura organizacional, objetivos y políticas de la organización, mediante la comunicación efectiva, trabajo en equipo y creatividad.',
                'Participa en la actualización de manuales, considerando las mejoras en los procesos, proporcionando información que orienta la reorganización del trabajo y el logro de objetivos organizacionales, trabajando en equipo y estableciendo una comunicación efectiva.'
              ],
              criterios: ['Incluye el diagnóstico con datos recolectados (encuesta, entrevista u observación)', 'Presenta la matriz FODA y el diagrama de Ishikawa del problema principal', 'Plantea objetivos estratégicos, estrategias, tareas, responsables y fechas en el plan de acción', 'Describe procesos y procedimientos con diagrama de flujo y responsables', 'Propone la actualización del manual de organización o de procedimientos', 'Entrega en formato digital ordenado, con portada, índice y fuentes']
            }
          ]
        },
        '2': {
          nombre: 'Gestiona documentación del área de recursos humanos', horas: 112,
          ac: [
            {
              titulo: 'Elabora la documentación interna y externa de la organización', pag: 22, ev: 'P',
              producto: 'La documentación interna y externa, elaborada conforme a las políticas de la organización', instr: 'R',
              desarrollo: [
                'Distingue la documentación interna y externa de la organización (circular, memorándum, actas, cartas, contratos, oficios, informes, solicitudes de empleo, expedientes del trabajador, entre otros), identificando la finalidad, elementos y características de los documentos, empleando reglas de comunicación, organización y toma de decisiones de forma autónoma.',
                'Recopila la información de acuerdo con el documento requerido, utilizando las TIC y haciendo las gestiones correspondientes con una comunicación efectiva y de forma autónoma.',
                'Redacta la información en el documento, de acuerdo con su finalidad y gestión, considerando la normatividad vigente, y utilizando las TIC, empleando la comunicación efectiva y toma de decisiones de forma autónoma.'
              ],
              criterios: ['Elige el tipo de documento adecuado a la finalidad (interno o externo)', 'Incluye todos los elementos del documento (membrete, fecha, destinatario, asunto, cuerpo, firma, anexos)', 'Redacta con claridad, cortesía y sin faltas de ortografía', 'Usa la información correcta y completa de la persona o del trámite', 'Respeta el formato institucional y la normatividad que aplica', 'Entrega en tiempo, en archivo digital con nombre ordenado y en impreso cuando se pide']
            },
            {
              titulo: 'Archiva documentación y expedientes del área de Recursos Humanos', pag: 22, ev: 'P',
              producto: 'El archivo organizado y actualizado, de acuerdo con la normatividad vigente', instr: 'LC',
              desarrollo: [
                'Clasifica documentos y expedientes, de acuerdo con el sistema de organización del área de recursos humanos, etiquetándolos para facilitar su identificación y determinar su destino.',
                'Integra documentación y expedientes considerando el proceso de archivo físico o digital, de acuerdo con el sistema de organización del área de recursos humanos de forma autónoma y cuidado del medio ambiente.',
                'Protege el proceso de archivo para cuidar la confidencialidad de la información del área de recursos humanos, de acuerdo con la normatividad vigente y conciencia social.',
                'Actualiza los archivos del área de recursos humanos, manteniendo o depurando los documentos y expedientes, considerando su uso y normatividad vigente, tomando decisiones responsables.'
              ],
              criterios: ['Clasifica con un sistema claro (alfabético, numérico, cronológico, temático o mixto)', 'Etiqueta carpetas y expedientes de forma uniforme y legible', 'Integra el expediente del trabajador completo y en orden', 'Organiza el archivo digital con carpetas y nombres de archivo consistentes', 'Protege los datos personales (acceso restringido, contraseñas, resguardo)', 'Registra altas, préstamos y bajas, y depura según los plazos de conservación']
            }
          ]
        }
      }
    },
    rII: {
      nombre: 'Integra el talento humano en la organización', horas: 272, semestre: 3, pag: 25, carrera: 'rh',
      resultados: ['Integrar el talento humano en la organización', 'Gestionar el proceso de reclutamiento, selección y admisión del talento humano', 'Gestionar los procesos de inducción y permanencia del talento humano'],
      sinco: SINCO, scian: SCIAN,
      fuentes: [
        'Arias Galicia, F. (2018). Administración de capital humano para el alto desempeño. Trillas.',
        'Chiavenato, I. (2011). Administración de recursos humanos (9ª ed.). McGraw-Hill.',
        'Chiavenato, I. (2020). Gestión del talento humano (5ª ed.). McGraw-Hill Education.',
        'Dessler, G. (2015). Administración de recursos humanos (14ª ed.). Pearson.',
        'Grados, J. (2013). Reclutamiento, selección, contratación e inducción del personal (4ª ed.). Manual Moderno.',
        'Guth, A. (2012). Reclutamiento, selección e integración de recursos humanos (2ª ed.). Trillas.',
        'Llanos, J. (2013). Integración de recursos humanos (2ª ed.). Trillas.'
      ],
      sub: {
        '1': {
          nombre: 'Gestiona el proceso de reclutamiento, selección y admisión del talento humano', horas: 144,
          ac: [
            {
              titulo: 'Recluta al talento humano para la organización', pag: 33, ev: 'P',
              producto: 'El reclutamiento del personal conforme a los requerimientos del puesto', instr: 'R',
              desarrollo: [
                'Elabora la descripción de los requerimientos del puesto vacante mediante el análisis del perfil del puesto, respetando la diversidad, multiculturalidad y el principio bioético de respeto a la dignidad de las personas; empleando la comunicación efectiva.',
                'Determina el tipo de reclutamiento interno o externo y las fuentes de reclutamiento; considerando el perfil de puesto y la disponibilidad del personal y las indicaciones del jefe inmediato; ejerciendo la toma de decisiones en la elección de medios impresos y digitales, comunicándose de forma efectiva y atendiendo el concepto de sistemas socioecológicos.',
                'Elige la técnica de reclutamiento que esté acorde con los requerimientos del puesto vacante y el tipo de reclutamiento, ejerciendo la toma de decisiones y comunicándolas al jefe inmediato para ser retroalimentado.',
                'Realiza la difusión interna o externa del puesto vacante, utilizando la técnica de reclutamiento elegida, empleando la comunicación efectiva a través de medios impresos y digitales, respetando la diversidad, la multiculturalidad y atendiendo la interacción entre los componentes sociales y ecológicos.'
              ],
              criterios: ['Describe el puesto vacante: objetivo, funciones, requisitos y condiciones, a partir del perfil de puesto', 'Usa lenguaje incluyente y sin requisitos discriminatorios (edad, sexo, estado civil, apariencia)', 'Justifica el tipo de reclutamiento (interno o externo) y las fuentes elegidas', 'Elige la técnica y los medios de difusión adecuados al puesto y al presupuesto', 'Redacta la vacante con datos completos: empresa, puesto, requisitos, ofrecimiento y cómo postularse', 'Entrega en tiempo y con buena presentación']
            },
            {
              titulo: 'Colabora en la selección del talento humano de acuerdo con el perfil de puesto', pag: 34, ev: 'P',
              producto: 'La selección del personal, de acuerdo con el perfil del puesto y el proceso', instr: 'R',
              desarrollo: [
                'Verifica el cumplimiento de los requerimientos del puesto, revisando los documentos de los candidatos, considerando los principios del proceso de selección de personal (colocación, orientación, ética profesional, entre otros) y los derechos humanos.',
                'Aplica técnicas, instrumentos y pruebas (conocimiento, aptitudes y habilidades, entre otras) a los candidatos en función del puesto, la planeación, organización del proceso de selección y las instrucciones del jefe inmediato; empleando las TIC, ejerciendo la comunicación efectiva, toma de decisiones y el respeto a los derechos humanos.',
                'Elabora el informe de resultados a partir del análisis de la aplicación de las técnicas, instrumentos y pruebas a los candidatos, empleando el pensamiento matemático y comunicándolo de forma clara e imparcial a su jefe, utilizando las TIC.',
                'Comunica los resultados del proceso de selección a los candidatos, aplicando el principio de ética profesional, mediante una comunicación efectiva y empática, utilizando las TIC.'
              ],
              criterios: ['Revisa la solicitud y los documentos de cada candidato contra el perfil del puesto', 'Prepara y aplica la entrevista y las pruebas con el guion y las instrucciones acordadas', 'Respeta los derechos humanos y la confidencialidad de los candidatos', 'Concentra los resultados en una matriz con puntajes y ponderaciones correctos', 'Redacta un informe claro e imparcial con la recomendación del candidato idóneo', 'Comunica los resultados a los candidatos con respeto y empatía']
            },
            {
              titulo: 'Asiste en la contratación del talento humano', pag: 35, ev: 'P',
              producto: 'El expediente del personal contratado, conforme a las políticas del área de Recursos Humanos', instr: 'LC',
              desarrollo: [
                'Revisa que el contrato laboral cumpla con la estructura y elementos establecidos en la normatividad vigente y el perfil del puesto.',
                'Informa al candidato las condiciones de contratación y los documentos que debe entregar de acuerdo el perfil de puesto y políticas de la empresa, a través de las TIC, empleando una comunicación efectiva, asertiva y empática.',
                'Integra el expediente del nuevo personal, registrándolo y archivándolo, de manera física y digital, utilizando el sistema de archivo de la organización, de manera responsable, autónoma y con economía ecológica.'
              ],
              criterios: ['El contrato tiene todos los elementos que pide la Ley Federal del Trabajo (art. 25)', 'Informa al candidato condiciones de trabajo y documentos por entregar por escrito', 'El expediente tiene todos los documentos de la lista de verificación', 'Los documentos están ordenados, foliados y con su carátula', 'Registra el alta en el control de personal (físico o digital)', 'Protege los datos personales del trabajador']
            }
          ]
        },
        '2': {
          nombre: 'Gestiona los procesos de inducción y permanencia del talento humano', horas: 128,
          ac: [
            {
              titulo: 'Induce el talento humano a la organización y al área de trabajo', pag: 35, ev: 'D',
              desempeno: 'La inducción del personal utilizando el manual de bienvenida', instrD: 'GO', instr: 'GO',
              desarrollo: [
                'Participa en la integración del manual de bienvenida, que contiene información básica sobre la organización, su historia, su cultura, valores y política, así como derechos y obligaciones del trabajador, entre otros, que se requieren para la inserción a la organización; utilizando las TIC, con una comunicación efectiva y con conciencia social.',
                'Da la bienvenida al trabajador, explicándole el organigrama, historia, cultura, valores y política de la organización, a través del manual, así como los trámites administrativos, realizando el recorrido por la empresa y presentándolo a su superior y compañeros de trabajo, mediante una comunicación efectiva y empática.'
              ],
              criterios: ['El manual de bienvenida tiene historia, filosofía, organigrama, políticas, derechos y obligaciones', 'Prepara el programa de inducción con agenda, responsables y materiales', 'Da la bienvenida con trato cordial y lenguaje claro', 'Explica el manual y los trámites administrativos del nuevo trabajador', 'Hace el recorrido y presenta al trabajador con su jefe y compañeros', 'Resuelve dudas y registra la inducción (lista de verificación firmada)']
            },
            {
              titulo: 'Da seguimiento a la adaptación y permanencia del talento humano', pag: 36, ev: 'P',
              producto: 'El reporte del seguimiento a la adaptación y permanencia del talento humano en la organización', instr: 'LC',
              desarrollo: [
                'Realiza encuestas periódicas para conocer la percepción del personal sobre aspectos del ambiente de trabajo como el estrés laboral, relaciones interpersonales, mobbing, discriminación, entre otros; identificando áreas de mejora, utilizando las TIC, mostrando empatía, mentalidad de crecimiento, colaboración y trabajo en equipo.',
                'Contribuye en el diseño de programas que promuevan el bienestar físico y emocional del personal, aplicando estrategias de motivación, actividades físicas y de salud socioemocional, atendiendo la normatividad vigente, utilizando las TIC, trabajando colaborativamente con creatividad y mentalidad de crecimiento; promoviendo el trabajo comunitario y sostenible.',
                'Aplica programas que generen un ambiente laboral óptimo para la permanencia del talento humano en su área de trabajo y en la organización, mostrando empatía, comunicándose asertivamente, regulando sus emociones y colaborando con los equipos de trabajo.'
              ],
              criterios: ['Diseña y aplica una encuesta de ambiente de trabajo anónima y respetuosa', 'Tabula y grafica los resultados en hoja de cálculo', 'Identifica áreas de mejora con base en los datos', 'Propone un programa de bienestar con objetivos, actividades, responsables y calendario', 'Considera la normatividad vigente (NOM-035-STPS-2018)', 'Entrega el reporte con conclusiones y seguimiento']
            }
          ]
        }
      }
    },
    rIII: {
      nombre: 'Implementa plan de desarrollo del talento humano', horas: 272, semestre: 4, pag: 38, carrera: 'rh',
      resultados: ['Implementar plan de desarrollo del talento humano', 'Gestionar los procesos de capacitación para el desarrollo del talento humano', 'Promover el clima laboral y condiciones de trabajo saludables en la organización'],
      sinco: SINCO.concat(['3131 Trabajadores en archivo y correspondencia']), scian: SCIAN,
      fuentes: [
        'Alcoba, J. y Mora, L. (2022). Cómo construir la experiencia de empleado. Claves para lograr compromiso con la organización. Almuzara.',
        'Alles, M. (2019). Formación, capacitación, desarrollo (vol. 1). Granica.',
        'Álvarez, F. y Faizal, E. (2019). Salud ocupacional. Guía práctica. Ediciones de la U.',
        'Arias Galicia, F. (2018). Administración de capital humano para el alto desempeño. Trillas.',
        'Chiavenato, I. (2020). Gestión del talento humano (5ª ed.). McGraw-Hill Education.',
        'Dessler, G. (2017). Administración de recursos humanos. Pearson Educación.'
      ],
      sub: {
        '1': {
          nombre: 'Gestiona los procesos de capacitación para el desarrollo del talento humano', horas: 160,
          ac: [
            {
              titulo: 'Detecta las necesidades de capacitación de los empleados', pag: 49, ev: 'P',
              producto: 'El diagnóstico de las necesidades de capacitación elaborado a partir de las técnicas aplicadas', instr: 'R',
              desarrollo: [
                'Aplica técnicas e instrumentos para recopilar información de las habilidades y conocimientos actuales y necesarios para lograr los objetivos y metas de la organización, respetando los derechos e integridad de las personas mediante una comunicación efectiva durante el proceso.',
                'Analiza la información recopilada de los perfiles de puestos, informes de desempeño, comentarios de los directivos y trabajadores a través del trabajo colaborativo y la regulación de emociones para identificar necesidades de capacitación utilizando las tecnologías de la información.',
                'Elabora el reporte del diagnóstico de las necesidades de capacitación a fin de que los superiores decidan la capacitación que se aplicará.'
              ],
              criterios: ['Elige y aplica técnicas e instrumentos (cuestionario, entrevista, observación) con respeto y confidencialidad', 'Compara el perfil del puesto con el desempeño real para encontrar brechas', 'Organiza y grafica los datos en hoja de cálculo', 'Prioriza las necesidades por puesto, área y urgencia', 'Redacta un reporte claro con conclusiones para que los superiores decidan', 'Entrega en tiempo y con buena presentación']
            },
            {
              titulo: 'Colabora en el diseño de programas de capacitación', pag: 50, ev: 'P',
              producto: 'El plan de capacitación elaborado a partir del diagnóstico de necesidades', instr: 'R',
              desarrollo: [
                'Define objetivos de capacitación considerando las tendencias y avances en la industria en la que opera la organización, dando respuesta a las necesidades de capacitación que procuren el respeto por los derechos humanos y medio ambiente.',
                'Selecciona los métodos más efectivos para llevar a cabo la capacitación y den respuesta a las necesidades detectadas, como cursos presenciales, en línea o seminarios web mediante el uso de tecnologías de la información, favoreciendo el trabajo colaborativo.',
                'Participa en la elaboración del plan de capacitación, que incluya: los objetivos de aprendizaje, los métodos de capacitación y los recursos necesarios para su implementación, atendiendo la conciencia y responsabilidad social con los trabajadores y el principio precautorio.'
              ],
              criterios: ['Los objetivos de aprendizaje responden a las necesidades del diagnóstico y son medibles', 'Elige métodos (presencial, en línea, en el puesto) justificados para cada necesidad', 'El plan incluye temas, participantes, instructor, fechas, duración y lugar', 'Considera los recursos necesarios y su costo', 'Incluye cómo se evaluará cada acción de capacitación', 'Usa el formato y lenguaje adecuados']
            },
            {
              titulo: 'Gestiona los recursos para llevar a cabo la capacitación', pag: 50, ev: 'D',
              desempeno: 'La organización de la capacitación siguiendo el plan establecido', instrD: 'GO', instr: 'GO',
              desarrollo: [
                'Colabora en el diseño, desarrollo y adaptación de materiales de capacitación, como presentaciones, manuales y recursos interactivos en colaboración y trabajo en equipo considerando el entorno y la consciencia ecológica.',
                'Cotiza los costos asociados con los programas de capacitación, como honorarios, proveedores, material didáctico, renta de espacios o uso de tecnología, y realiza seguimiento del gasto para garantizar un uso eficiente de los recursos, considerando los principios de los sistemas de economía ecológica.',
                'Coordina la logística antes y durante la capacitación que incluye la reserva de espacios, la programación de sesiones, registro, seguimiento de inscripciones y verificación de su efectividad e identificando si es necesario realizar ajustes ejerciendo comunicación con los participantes de manera empática y colaborativa.'
              ],
              criterios: ['Prepara materiales claros y adecuados (presentación, manual o recurso interactivo)', 'Cotiza al menos dos opciones y lleva el control del gasto', 'Reserva espacio, equipo y horario con anticipación', 'Lleva el registro de inscripción y asistencia', 'Atiende a los participantes con trato empático y resuelve imprevistos', 'Ajusta lo necesario durante la sesión']
            },
            {
              titulo: 'Realiza el seguimiento y evaluación del impacto de la capacitación', pag: 51, ev: 'P',
              producto: 'El informe de capacitación elaborado con base en los resultados de los participantes', instr: 'LC',
              desarrollo: [
                'Recopila datos utilizando diferentes métodos como encuestas, entrevistas, observaciones o análisis de desempeños comparables con los indicadores de medición que le permiten evaluar el impacto de la capacitación haciendo uso de las tecnologías de la información.',
                'Elabora el informe del resultado de la capacitación, analizando los datos recopilados y el impacto de la capacitación para identificar tendencias y áreas de mejora tomando en cuenta los sistemas socioecológicos.',
                'Comunica de manera asertiva los resultados a sus superiores para informar a los responsables y colaboradores involucrados en la capacitación, brindando retroalimentación constructiva y recomendaciones para futuras acciones. Estos informes pueden incluir estadísticas, gráficos y recomendaciones.'
              ],
              criterios: ['Aplica instrumentos de evaluación (reacción, aprendizaje, comportamiento o resultados)', 'Calcula indicadores (asistencia, aprobación, mejora antes y después)', 'Presenta los resultados con tablas y gráficas', 'Identifica tendencias y áreas de mejora', 'Da recomendaciones concretas para futuras capacitaciones', 'Comunica los resultados con respeto y claridad']
            }
          ]
        },
        '2': {
          nombre: 'Promueve condiciones de trabajo saludables en la organización', horas: 112,
          ac: [
            {
              titulo: 'Mantiene un ambiente y condiciones de trabajo saludable en la organización', pag: 52, ev: 'P',
              producto: 'El programa de promoción de la salud y bienestar en el trabajo, aplicando la normatividad vigente', instr: 'LC',
              desarrollo: [
                'Colabora en la elaboración del programa de promoción de la salud y el bienestar en el trabajo, que este se encuentre en armonía con el logro y metas de la organización; trabajando de manera colaborativa, considerando los sistemas socioecológicos y el principio precautorio.',
                'Aplica el programa promoviendo la cultura de prevención en la organización concientizando a los empleados sobre la importancia de la seguridad y la salud en el trabajo, proporcionando capacitación y formación sobre prevención de riesgos, fomentando el cumplimiento de las normas y procedimientos establecidos.',
                'Apoya en las inspecciones periódicas en los lugares de trabajo para identificar el cumplimiento del programa de seguridad y salud laboral e identificar las buenas prácticas en materia de prevención de riesgos que contribuyan a los principios de sostenibilidad.'
              ],
              criterios: ['El programa tiene objetivo, diagnóstico, actividades, responsables, calendario e indicadores', 'Se alinea con las metas de la organización y con la normatividad vigente', 'Incluye acciones de salud física, emocional y prevención', 'Prepara la difusión o la plática para los trabajadores', 'Usa una lista de verificación para la inspección del área', 'Registra hallazgos y buenas prácticas']
            },
            {
              titulo: 'Realiza acciones de prevención de riesgos en la organización', pag: 52, ev: 'P',
              producto: 'El programa de prevención de riesgo en el trabajo, aplicando la normatividad vigente', instr: 'LC',
              desarrollo: [
                'Identifica, en coordinación con la comisión de seguridad e higiene, los diferentes riesgos laborales (como riesgos físicos, químicos, ergonómicos o psicosociales que pueden existir en la organización), para determinar su gravedad y probabilidad de ocurrencia, priorizando aquellos que representen un mayor peligro para los empleados, considerando los servicios ecosistémicos y la conciencia social.',
                'Colabora en la elaboración de programas de prevención con base en la identificación de riesgos. Estos programas deben incluir medidas y acciones específicas para minimizar, reducir, controlar o eliminar los riesgos identificados, implementando protocolos de seguridad, proporcionar equipos de protección personal, establecer procedimientos de emergencia, etc., aplicando la resolución de problemas y la conciencia socioecológica.',
                'Aplica el programa promoviendo la cultura de prevención en la organización a partir de una comunicación asertiva y regulación de emociones, concientizando a los empleados sobre la importancia de la seguridad y la salud en el trabajo, proporcionando capacitación y formación sobre prevención de riesgos, y fomentando el cumplimiento de las normas y procedimientos establecidos.',
                'Realiza seguimiento continuo de manera empática para verificar la efectividad de las medidas preventivas implementadas y el cumplimiento de protocolos de evaluaciones de riesgos en los diferentes puestos de trabajo y áreas de la empresa para identificar posibles peligros y riesgos para la seguridad y la salud de los empleados, manteniendo registros precisos y actualizados sobre lesiones y accidentes laborales.'
              ],
              criterios: ['Identifica riesgos físicos, químicos, ergonómicos y psicosociales del área', 'Valora cada riesgo por gravedad y probabilidad y los prioriza', 'Propone medidas de control (eliminar, sustituir, controles, EPP)', 'Incluye procedimientos de emergencia y señalización', 'Aplica la normatividad vigente (NOM de la STPS que correspondan)', 'Lleva registros de seguimiento, incidentes y accidentes']
            }
          ]
        }
      }
    },
    rIV: {
      nombre: 'Evalúa el desempeño del talento humano', horas: 192, semestre: 5, pag: 55, carrera: 'rh',
      resultados: ['Evaluar el desempeño del talento humano', 'Gestionar la aplicación de la evaluación del desempeño humano', 'Medir el desempeño del talento humano'],
      sinco: SINCO.slice(1), scian: SCIAN,
      fuentes: [
        'Arias Galicia, F. (2018). Administración de capital humano para el alto desempeño. Trillas.',
        'Chiavenato, I. (2020). Gestión del talento humano (5ª ed.). McGraw-Hill Education.',
        'Del Río, D. / HRider (2018, 21 de marzo). Guía sobre qué es y cómo realizar la evaluación del desempeño. HRider.net.',
        'Dessler, G. (2015). Administración de recursos humanos (14ª ed.). Pearson.',
        'Grados Espinosa, J. (2020). Calificación de méritos. Evaluación de competencias laborales. Trillas.'
      ],
      sub: {
        '1': {
          nombre: 'Gestiona la aplicación de la evaluación del desempeño humano', horas: 112,
          ac: [
            {
              titulo: 'Colabora en el diseño del proceso de evaluación del desempeño', pag: 62, ev: 'P',
              producto: 'El plan de trabajo del proceso de evaluación desarrollado de acuerdo con el perfil del puesto', instr: 'LC',
              desarrollo: [
                'Analiza los objetivos, funciones y actividades principales de cada puesto, determinando los indicadores de desempeño o factores de evaluación (cualitativos y/o cuantitativos) en los que se establezcan los grados de cumplimiento y sus puntuaciones para evaluar al talento humano de la organización, colaborando en equipo, ejerciendo la toma de decisiones de forma autónoma.',
                'Determina los aspectos a evaluar: cualidades del trabajador, conocimiento del puesto de trabajo y de la organización, calidad en el trabajo, potencial de desarrollo, contribuciones, entre otros, considerando la eficiencia y eficacia en el desempeño laboral para el logro de los objetivos de la organización, tomando decisiones de forma autónoma y trabajando colaborativamente.',
                'Selecciona los métodos de evaluación del desempeño de acuerdo con quién evalúa (Autoevaluación, 90°, 180°, 270° o 360°) y qué se evalúa (evaluación por objetivos, evaluación graduada, evaluación por prueba, entre otras), actuando de forma autónoma en la toma de decisiones y colaborando en el equipo de trabajo.',
                'Define la periodicidad con que se realizará la evaluación, para calificar el rendimiento, productividad, grado de integración al equipo de trabajo y capacidad de crecimiento del talento humano, considerando el logro de los objetivos de cada puesto de trabajo y los fines de la organización, ejerciendo la toma de decisiones con autonomía en el trabajo, colaborando en los equipos de trabajo.'
              ],
              criterios: ['Analiza el perfil y las funciones del puesto', 'Define indicadores o factores de evaluación con grados y puntuaciones', 'Determina los aspectos a evaluar del puesto', 'Elige y justifica el método (quién evalúa y qué se evalúa)', 'Define la periodicidad y el calendario de la evaluación', 'El plan de trabajo es claro, completo y entregado en tiempo']
            },
            {
              titulo: 'Define los instrumentos de evaluación', pag: 63, ev: 'P',
              producto: 'Los instrumentos de evaluación elaborados conforme al perfil del puesto', instr: 'LC',
              desarrollo: [
                'Selecciona el tipo de instrumento de evaluación a utilizar: entrevista, encuesta, evaluación por prueba, entre otras, y la forma de aplicación manual o con apoyo del uso tecnológico, ejerciendo la toma de decisiones de forma autónoma, trabajando colaborativamente.',
                'Colabora en la elaboración de instrumentos de evaluación: entrevista, encuesta, lista de cotejo, rúbrica, entre otros, conforme a los aspectos a evaluar para cada puesto de trabajo, empleando medios digitales, aplicando la creatividad, comunicándose de forma efectiva y ejerciendo la toma de decisiones.'
              ],
              criterios: ['Elige el instrumento adecuado al método y al puesto', 'Los reactivos corresponden a los factores de evaluación', 'Incluye escala, ponderación e instrucciones claras', 'Prevé su aplicación manual o digital', 'Cuida la redacción, la presentación y la confidencialidad']
            },
            {
              titulo: 'Realiza la logística de la aplicación de la evaluación', pag: 64, ev: 'D',
              desempeno: 'La organización de la evaluación del desempeño al personal conforme a lo planeado', instrD: 'GO', instr: 'GO',
              desarrollo: [
                'Organiza el lugar o espacio y fecha en que se realizará la evaluación del desempeño, en función al método de evaluación determinado, empleando la comunicación efectiva, apoyándose en medios digitales y ejerciendo la toma de decisiones.',
                'Notifica al personal de manera empática que será evaluado, así como el lugar y fecha de aplicación, informando a su jefe inmediato y a los actores involucrados, de acuerdo con el método de evaluación seleccionado, utilizando una comunicación asertiva y efectiva a través del uso de tecnologías de información.'
              ],
              criterios: ['Reserva lugar, fecha y recursos según el método', 'Elabora el calendario de aplicación', 'Notifica por escrito al personal, al jefe inmediato y a los involucrados', 'El mensaje es empático, claro y oportuno', 'Resuelve imprevistos con orden']
            }
          ]
        },
        '2': {
          nombre: 'Mide el desempeño del talento humano', horas: 80,
          ac: [
            {
              titulo: 'Ejecuta la evaluación del desempeño del talento humano', pag: 64, ev: 'D',
              desempeno: 'La evaluación del desempeño realizada, de acuerdo con perfil del puesto', instrD: 'GO', instr: 'GO',
              desarrollo: [
                'Registra la asistencia del personal a evaluar, verificando sus datos personales y el puesto en el que se evalúa, mediante la comunicación efectiva y de manera empática.',
                'Explica las instrucciones al personal a evaluar (tiempo, materiales número de evaluaciones, entre otras), para la realización de la evaluación, mediante la comunicación efectiva y utilizando la empatía.',
                'Aplica la evaluación del desempeño conforme a la metodología e instrumento seleccionado, de manera física o a través de tecnologías de información (software), regulando emociones y cuidando el bienestar emocional afectivo.'
              ],
              criterios: ['Registra asistencia y verifica datos y puesto', 'Explica instrucciones, tiempo y materiales', 'Aplica el instrumento conforme a la metodología', 'Mantiene trato empático y regula sus emociones', 'Resguarda las respuestas con confidencialidad']
            },
            {
              titulo: 'Elabora informes de la evaluación del desempeño humano', pag: 65, ev: 'P',
              producto: 'El informe de la evaluación de desempeño humano, elaborado', instr: 'LC',
              desarrollo: [
                'Interpreta los resultados de la evaluación de manera cualitativa y cuantitativa, empleando el pensamiento matemático y las tecnologías de información a través de software.',
                'Elabora el informe de resultados de la evaluación el cual incluye el resumen ejecutivo, la información estadística y la estrategia de difusión, a través de la identificación de puntos fuertes y los puntos de mejora, para diseñar estrategias más completas, utilizando el pensamiento matemático, las TIC, comunicándose de forma clara y precisa para la toma de decisiones.'
              ],
              criterios: ['Calcula puntajes, promedios y porcentajes correctamente', 'Presenta tablas y gráficas en hoja de cálculo', 'Incluye resumen ejecutivo', 'Identifica puntos fuertes y de mejora', 'Propone estrategias y su difusión', 'Redacción clara y precisa']
            }
          ]
        }
      }
    },
    rV: {
      nombre: 'Maneja nómina y compensaciones del talento humano', horas: 192, semestre: 6, pag: 67, carrera: 'rh',
      resultados: ['Manejar nómina y compensaciones del talento humano', 'Auxiliar en el cálculo de la nómina ordinaria', 'Auxiliar en el cálculo de la nómina extraordinaria'],
      sinco: SINCO.slice(1), scian: SCIAN,
      fuentes: [
        'Chiavenato, I. (2020). Gestión del talento humano (5ª ed.). McGraw-Hill Education.',
        'Pérez Chávez, J., Fol Olguín, R. y Campero Guerrero, E. (2023). Manual para el control integral de nóminas (19ª ed.). Tax Editores.',
        'Pérez Chávez, J. y Fol Olguín, R. (2023). Taller de prácticas laborales y de seguridad social (19ª ed.). Tax Editores.',
        'Sánchez Luján, A. (2022). Cálculo de prestaciones laborales. Tax Editores.',
        'Sánchez Luján, A. (2022). Cálculo de liquidaciones laborales. Tax Editores.',
        'Ley Federal del Trabajo, Ley del Seguro Social y Ley del Impuesto sobre la Renta (textos vigentes).'
      ],
      sub: {
        '1': {
          nombre: 'Auxilia en el cálculo de la nómina ordinaria', horas: 128,
          ac: [
            {
              titulo: 'Realiza altas, modificaciones y bajas ante la autoridad tributaria e instituciones de seguridad social', pag: 75, ev: 'P',
              producto: 'Los formatos de altas, modificaciones y bajas, requisitados', instr: 'LC',
              desarrollo: [
                'Verificar los datos del trabajador correspondiente al RFC y CURP para el alta del trabajador, realizándolo de forma autónoma.',
                'Calcula el salario diario integrado para determinar alta o modificación del salario base de cotización ante las instituciones de seguridad social, de acuerdo con la normatividad vigente, empleando el pensamiento matemático, las TIC y trabajando colaborativamente.',
                'Selecciona el formato de acuerdo con el movimiento administrativo (alta, baja o modificaciones) a realizar para el cálculo de la nómina ordinaria, utilizando las TIC, tomando decisiones de forma autónoma.',
                'Elabora formatos para el alta o baja del trabajador, considerando la normatividad tributaria, laboral y de seguridad social vigente, realizándolo de forma autónoma.',
                'Gestiona las altas, bajas y modificaciones ante las instituciones de seguridad social correspondiente, según el tipo de empresa pública o privada, utilizando las TIC y de manera autónoma.'
              ],
              criterios: ['Verifica RFC y CURP del trabajador', 'Calcula correctamente el salario diario integrado y el SBC', 'Elige el formato o movimiento correcto (alta, baja o modificación)', 'Llena los formatos sin errores ni datos faltantes', 'Describe el trámite ante la institución correspondiente', 'Cuida la confidencialidad de los datos personales']
            },
            {
              titulo: 'Calcula las percepciones y prestaciones', pag: 76, ev: 'P',
              producto: 'Los cálculos de las percepciones y prestaciones de ley, elaborados', instr: 'R',
              desarrollo: [
                'Actualiza el cuadro de antigüedad para determinar el periodo, prima vacacional y aguinaldo de los trabajadores, conforme a los registros del área recursos humanos, de manera autónoma.',
                'Calcula percepciones de los trabajadores de acuerdo con su contrato, aplicando la normatividad laboral vigente, utilizando las TIC, el pensamiento matemático y trabajo colaborativo.',
                'Calcula prestaciones de ley (prima vacacional, aguinaldo, participación de los trabajadores en las utilidades, prima dominical, entre otras) y superiores, de los trabajadores de acuerdo con su contrato, aplicando la normatividad laboral vigente, utilizando pensamiento matemático, uso de las TIC y trabajo colaborativo.'
              ],
              criterios: ['Cuadro de antigüedad actualizado con días de vacaciones por año', 'Calcula sueldo, horas extra y otras percepciones según el contrato', 'Calcula vacaciones, prima vacacional y aguinaldo conforme a la LFT', 'Calcula PTU y prima dominical cuando aplican', 'Distingue prestaciones de ley y superiores', 'Presenta los cálculos ordenados en hoja de cálculo']
            },
            {
              titulo: 'Calcula las deducciones para integrar la nómina', pag: 76, ev: 'P',
              producto: 'Los cálculos de las deducciones, elaborados', instr: 'R',
              desarrollo: [
                'Calcula las contribuciones para trabajadores asalariados y por honorarios, que establece la legislación fiscal, conforme a la normatividad vigente, con el pensamiento matemático, y trabajo colaborativo.',
                'Calcula la cuota obrero – patronal de seguridad social, conforme al salario base de cotización determinado, aplicando la normatividad vigente, empleando pensamiento matemático, trabajo colaborativo y uso de las TIC.',
                'Captura incidencias (retardos, faltas, entre otras) de los trabajadores para la generación de nómina de la organización, correspondientes al periodo según al reglamento interno de la empresa y la normatividad vigente, uso de las TIC y de manera autónoma.'
              ],
              criterios: ['Calcula el ISR con la tarifa vigente del periodo', 'Aplica el subsidio para el empleo cuando corresponde', 'Calcula la retención por honorarios', 'Calcula las cuotas obrero-patronales del IMSS con el SBC', 'Registra correctamente faltas, retardos e incapacidades', 'Presenta los cálculos ordenados y comprobables']
            },
            {
              titulo: 'Integra la nómina ordinaria', pag: 77, ev: 'P',
              producto: 'La nómina ordinaria elaborada de acuerdo con la normatividad vigente', instr: 'LC',
              desarrollo: [
                'Elabora el reporte de la nómina ordinaria integrando percepciones, prestaciones y deducciones, para el cumplimiento del pago del sueldo líquido o neto del trabajador en el periodo, con el uso de las TIC, y de manera autónoma.',
                'Notifica al área de recursos financieros, para la dispersión del pago correspondientes al periodo y la emisión del comprobante digital de pago (CFDI), conforme a la normatividad vigente, con el apoyo de las TIC, de manera autónoma.'
              ],
              criterios: ['La nómina integra percepciones, prestaciones y deducciones de cada trabajador', 'El neto a pagar es correcto', 'Incluye totales por concepto y por trabajador', 'Elabora la notificación a finanzas para la dispersión', 'Identifica los datos del CFDI de nómina', 'Entrega en tiempo y con buena presentación']
            }
          ]
        },
        '2': {
          nombre: 'Auxilia en el cálculo de la nómina extraordinaria', horas: 64,
          ac: [
            {
              titulo: 'Determina el tipo de recisión o terminación de la relación laboral', pag: 77, ev: 'P',
              producto: 'Los conceptos para el pago de finiquito, liquidación o ambos, determinados conforme a las causales de terminación o recisión laboral', instr: 'R',
              desarrollo: [
                'Identifica las causales de la terminación o recisión de la relación laboral del trabajador con la organización, para su aplicación, conforme a la normatividad vigente, con trabajo colaborativo.',
                'Establece los conceptos que considera para el pago del finiquito, liquidación o ambos según corresponda al trabajador, de acuerdo con la normatividad vigente, con autonomía y aplicando el trabajo colaborativo.'
              ],
              criterios: ['Distingue terminación, rescisión sin responsabilidad para el patrón y rescisión imputable al patrón', 'Identifica la causal en la LFT', 'Distingue finiquito de liquidación', 'Lista los conceptos que corresponden a cada caso', 'Fundamenta con la normatividad vigente']
            },
            {
              titulo: 'Determina el finiquito o liquidación de acuerdo con las causales', pag: 78, ev: 'P',
              producto: 'Los cálculos del finiquito o liquidación, elaborados', instr: 'R',
              desarrollo: [
                'Calcula cada uno de los conceptos por percepciones y prestaciones que corresponda al trabajador, de acuerdo con la normatividad vigente, con uso del pensamiento matemático, de forma autónoma y uso de las TIC.',
                'Calcula cada uno de los conceptos por deducciones que corresponda al trabajador, de acuerdo con la normatividad vigente, aplicando el pensamiento matemático y de manera autónoma.'
              ],
              criterios: ['Calcula los proporcionales (aguinaldo, vacaciones, prima vacacional) y días pendientes', 'Calcula indemnización y prima de antigüedad cuando corresponden', 'Aplica los topes de la LFT', 'Separa la parte exenta y gravada y calcula el ISR', 'Presenta el recibo de finiquito o liquidación ordenado']
            },
            {
              titulo: 'Integra la nómina extraordinaria', pag: 78, ev: 'P',
              producto: 'La nómina extraordinaria elaborada de acuerdo con la normatividad vigente', instr: 'LC',
              desarrollo: [
                'Elabora el reporte de la nómina extraordinaria integrando percepciones, prestaciones y deducciones, para el cumplimiento del pago del sueldo líquido o neto del trabajador en el periodo, con trabajo colaborativo y uso de las TIC.',
                'Notifica al área de recursos financieros, para la dispersión del pago correspondientes al periodo y la emisión del comprobante digital de pago (CFDI), conforme a la normatividad vigente, con uso de las TIC y trabajo colaborativo.',
                'Elabora formato de baja del trabajador en la organización, ante la institución de seguridad social, por la terminación de relación laboral, con uso de las TIC y de forma autónoma.'
              ],
              criterios: ['La nómina extraordinaria integra todos los conceptos del finiquito o liquidación', 'El neto a pagar es correcto', 'Elabora la notificación a finanzas y los datos del CFDI', 'Elabora la baja ante el IMSS con fecha y causa correctas', 'Entrega en tiempo y con buena presentación']
            }
          ]
        }
      }
    }
  });
})();
