/* Profe+ · Datos por carrera: versiones de Técnico en Administración de Recursos Humanos (rh) y de asignaturas del
   bachillerato general (gen) para las secciones que antes eran solo de Mecatrónica: test de vida y carrera (áreas,
   textos RIASEC y roles de habilidades), Conócete (confianza y razonamiento), frase del día, «Que se enamoren de…»
   y dinámicas (bingo humano, ¿Qué concepto soy?, tabú y retos rápidos).
   Textos propios de Profe+ («Dicho de RH», «Dicho del aula»); las citas de autores se revisaron en fuentes publicadas.
   Personas y empresas de los ejemplos: ficticias. Archivo independiente: no depende de Profe+ (lo usan también
   vida.html y conocete.html). */
(function () {
  'use strict';
  window.CARRERAS_DATA = {
    /* ===================================================================================================
       RECURSOS HUMANOS
       =================================================================================================== */
    rh: {
      nombre: 'Recursos Humanos',
      vida: {
        AREAS: [
          { k: 'rys', n: 'Reclutamiento y selección', ico: '🔎', it: ['Publicar una vacante en redes y bolsas de trabajo', 'Entrevistar a personas que buscan empleo', 'Revisar currículums y elegir a quién llamar', 'Dar la bienvenida y la inducción a quien entra'] },
          { k: 'cap', n: 'Capacitación y desarrollo', ico: '🎓', it: ['Detectar qué necesita aprender el personal', 'Organizar un curso para un equipo de trabajo', 'Dar un taller frente a un grupo', 'Diseñar un plan de carrera para un trabajador'] },
          { k: 'nom', n: 'Nómina y compensaciones', ico: '🧾', it: ['Calcular la nómina de la semana en una hoja de cálculo', 'Calcular aguinaldo, vacaciones y prima vacacional', 'Revisar que los recibos de nómina estén bien', 'Comparar sueldos y prestaciones con otras empresas'] },
          { k: 'sst', n: 'Seguridad y salud en el trabajo', ico: '🦺', it: ['Hacer un recorrido para encontrar riesgos', 'Organizar una campaña de salud o bienestar', 'Revisar que el personal use su equipo de protección', 'Preparar un simulacro de evacuación'] },
          { k: 'rel', n: 'Relaciones laborales y clima', ico: '🤝', it: ['Ayudar a resolver un conflicto entre compañeros', 'Aplicar una encuesta de clima laboral', 'Explicar a un trabajador sus derechos y obligaciones', 'Organizar un evento de integración'] },
          { k: 'org', n: 'Organización y evaluación', ico: '📊', it: ['Dibujar el organigrama de una empresa', 'Escribir la descripción y el perfil de un puesto', 'Evaluar el desempeño de un equipo con indicadores', 'Ordenar y cuidar los expedientes del personal'] }
        ],
        RIASEC: {
          R: { mec: 'Recorridos por la planta, seguridad e higiene, logística de cursos y eventos, y trabajo de campo con el personal.', job: ['Auxiliar de seguridad e higiene', 'Coordinador/a de logística de capacitación', 'Auxiliar de servicios al personal', 'Brigadista y responsable de protección civil'] },
          I: { mec: 'Analizar datos de rotación, ausentismo y desempeño; investigar por qué se va la gente y qué la hace quedarse.', job: ['Analista de indicadores de personal', 'Analista de compensaciones', 'Investigador/a de clima laboral', 'Psicología organizacional o del trabajo'] },
          A: { mec: 'Diseñar campañas internas, manuales de bienvenida, vacantes atractivas y materiales de capacitación.', job: ['Diseño de materiales de capacitación', 'Comunicación interna', 'Marca empleadora y redes de la empresa', 'Diseño instruccional'] },
          S: { mec: 'Entrevistar, capacitar, escuchar al personal, orientar y cuidar su bienestar.', job: ['Reclutador/a', 'Instructor/a de capacitación', 'Auxiliar de bienestar y relaciones laborales', 'Psicología, trabajo social o pedagogía'] },
          E: { mec: 'Negociar, coordinar equipos, convencer a la dirección de un proyecto y emprender tu propia consultoría.', job: ['Supervisor/a o jefe/a de Recursos Humanos', 'Ejecutivo/a de agencia de reclutamiento', 'Consultor/a de Recursos Humanos', 'Administración de empresas o relaciones industriales'] },
          C: { mec: 'Nómina, expedientes, contratos, altas y bajas en el IMSS, reportes y control de asistencia.', job: ['Auxiliar de nómina', 'Auxiliar administrativo de personal', 'Control de asistencia y expedientes', 'Contaduría o administración'] }
        },
        HAB_ROL: { manual: 'Responsable de logística y materiales', logica: 'Analista de nómina e indicadores', digital: 'Responsable de hojas de cálculo y sistemas', creativa: 'Diseñador/a de campañas internas', comunica: 'Entrevistador/a y vocero/a', equipo: 'Coordinador/a de integración', orden: 'Responsable de expedientes y calidad', lider: 'Jefe/a del proyecto' }
      },
      conoce: {
        confianza: {
          t: 'Confianza en Recursos Humanos', ico: '🤝',
          dims: [{ n: 'Comunicación y entrevista', ico: '🗣️' }, { n: 'Documentos y expedientes', ico: '🗂️' }, { n: 'Hoja de cálculo y nómina', ico: '🧮' }, { n: 'Leyes y normas del trabajo', ico: '⚖️' }, { n: 'Capacitar y hablar en público', ico: '🎤' }, { n: 'Conflictos y trabajo en equipo', ico: '🤝' }],
          items: [
            [0, 'Hacer una entrevista de trabajo siguiendo una guía de preguntas.'], [1, 'Redactar un oficio o un memorándum con todos sus elementos.'], [2, 'Usar fórmulas en una hoja de cálculo para sumar y multiplicar.'], [3, 'Encontrar en la Ley Federal del Trabajo lo que dice de vacaciones o aguinaldo.'], [4, 'Explicar un tema a un grupo durante 5 minutos.'], [5, 'Ayudar a que dos compañeros que discuten lleguen a un acuerdo.'],
            [0, 'Escuchar a alguien con atención y hacerle buenas preguntas.'], [1, 'Armar un expediente de personal completo y ordenado.'], [2, 'Calcular el sueldo de una semana con días trabajados y faltas.'], [3, 'Explicar a un trabajador un derecho que tiene.'], [4, 'Preparar el material y la agenda de un curso corto.'], [5, 'Dar retroalimentación a alguien sin que se sienta atacado.']
          ],
          guia: { mide: 'Autoeficacia: qué tan capaz se siente en 6 áreas de la carrera de Recursos Humanos.', noMide: 'Lo que sabe hacer de verdad. Hay quien sabe mucho y se tiene poca confianza, y al revés.', leer: 'Las áreas con poca confianza son donde conviene enseñar con pasos chicos y éxitos rápidos. Compara con lo que ves en las prácticas y simulaciones.', ayudar: ['La confianza crece con logros reales: simulaciones cortas que sí salen (una entrevista, un recibo bien calculado).', 'Que vea a un compañero parecido a él lograrlo (modelos cercanos).', 'Retroalimentación concreta: «tu entrevista funcionó porque preguntaste por ejemplos reales…».', 'En equipos, junta a quien tiene confianza en un área con quien no.'], fuente: 'Bandura, A. (1997). Self-efficacy: The exercise of control. Frases propias de Profe+.' }
        },
        icar: [
          'Encontrar patrones: tendencias de rotación, faltas o ventas de un mes a otro, y fórmulas que se repiten en la nómina.',
          'Lógica visual: leer organigramas, tablas y gráficas de indicadores, y encontrar el dato que no cuadra.',
          'Imaginar espacios y distribuciones: acomodar un salón de capacitación, rutas de evacuación y mapas de riesgos.',
          'Leer leyes, contratos y reglamentos; redactar documentos claros y explicar a otros sus derechos y obligaciones.'
        ]
      },
      frases: [
        ['La única forma de hacer un gran trabajo es amar lo que haces.', 'Steve Jobs'],
        ['No hay nada tan inútil como hacer con gran eficiencia lo que no debería hacerse en absoluto.', 'Peter Drucker'],
        ['La gente no se queda por el sueldo nada más: se queda donde se siente tomada en cuenta.', 'Dicho de RH'],
        ['Una empresa no es su edificio: es su gente.', 'Dicho de RH'],
        ['Contratar bien ahorra cien problemas después.', 'Dicho de RH'],
        ['Un buen reclutador no busca a la persona perfecta: busca a la persona correcta para el puesto.', 'Dicho de RH'],
        ['Lo que no está en el expediente, no se puede comprobar.', 'Dicho de RH'],
        ['Un centavo mal calculado en la nómina es un problema grande para quien lo recibe.', 'Dicho de RH'],
        ['Escuchar es la herramienta más barata y más poderosa de Recursos Humanos.', 'Dicho de RH'],
        ['La primera semana de un trabajador dice si se va a quedar.', 'Dicho de RH'],
        ['Capacitar cuesta; no capacitar cuesta más.', 'Dicho de RH'],
        ['La seguridad en el trabajo no es un letrero: es una costumbre.', 'Dicho de RH'],
        ['Un conflicto bien atendido hoy es un equipo más fuerte mañana.', 'Dicho de RH'],
        ['Trata a cada persona como te gustaría que trataran a tu familia en su trabajo.', 'Dicho de RH'],
        ['El organigrama dice quién manda; el clima laboral dice cómo se vive.', 'Dicho de RH'],
        ['Evaluar no es castigar: es ayudar a crecer.', 'Dicho de RH'],
        ['Una vacante clara atrae a quien buscas; una confusa atrae a todos y a nadie.', 'Dicho de RH'],
        ['Revisa dos veces la nómina; la gente la revisa una sola vez, y se acuerda.', 'Dicho de RH'],
        ['La confianza del personal se gana en años y se pierde en un día.', 'Dicho de RH'],
        ['Detrás de cada número de empleado hay una persona con nombre.', 'Dicho de RH'],
        ['Un buen ambiente de trabajo se construye con detalles pequeños todos los días.', 'Dicho de RH'],
        ['Pregunta por ejemplos reales: el pasado dice más que las promesas.', 'Dicho de RH'],
        ['La retroalimentación a tiempo vale más que la evaluación perfecta a destiempo.', 'Dicho de RH'],
        ['La ley se consulta, no se adivina.', 'Dicho de RH'],
        ['Quien cuida a su gente cuida a sus clientes.', 'Dicho de RH'],
        ['Un perfil de puesto bien hecho es el mapa de toda la contratación.', 'Dicho de RH'],
        ['La discreción es parte del uniforme de Recursos Humanos.', 'Dicho de RH'],
        ['Los datos te dicen qué pasa; las personas te dicen por qué.', 'Dicho de RH'],
        ['Dar las gracias no cuesta y cambia el día de alguien.', 'Dicho de RH'],
        ['Una buena inducción hace que nadie se sienta perdido el primer día.', 'Dicho de RH'],
        ['El talento se atrae con oportunidades y se queda con respeto.', 'Dicho de RH'],
        ['Primero entiende el problema; después propón la solución.', 'Dicho de RH'],
        ['Cada simulación de hoy es una entrevista real que harás mejor mañana.', 'Dicho de RH'],
        ['Ser justo no es tratar igual a todos: es darle a cada quien lo que le corresponde.', 'Dicho de RH'],
        ['Un equipo diverso ve más soluciones que un equipo de copias.', 'Dicho de RH'],
        ['El mejor reglamento es el que todos entienden.', 'Dicho de RH'],
        ['Lo que se mide se puede mejorar, si también se platica.', 'Dicho de RH'],
        ['Recursos Humanos no es solo papeleo: es hacer que el trabajo sea un buen lugar para vivir.', 'Dicho de RH'],
        ['Hoy practicas con un caso ficticio; mañana será la vida de alguien. Hazlo con cuidado.', 'Dicho de RH'],
        ['Una pregunta amable abre más puertas que una orden.', 'Dicho de RH']
      ],
      profe: { t: 'Que se enamoren de Recursos Humanos', ico: '🤝', items: [
        ['Que ellos escriban para qué les sirve', 'Al cerrar un tema: 2 o 3 renglones de cómo lo usarían en su primer trabajo, en el negocio de su familia o en la empresa donde quieren estar («¿Para qué me sirve esto?»). Funciona más si lo escriben ellos que si se los dices tú.', ['hulleman']],
        ['Trae el mundo del trabajo al salón', 'Charlas cortas de reclutadores, auxiliares de nómina o encargados de seguridad (en persona o videollamada). Que cuenten un día normal y un día difícil. Tus propias historias de trabajo también enganchan.', ['kash', 'kash16']],
        ['Documentos reales (con datos ficticios)', 'Un recibo de nómina, un contrato, una solicitud de empleo, una vacante publicada: que los lean, los llenen y les encuentren errores. Lo que se toca y se corrige se aprende.', []],
        ['Simulaciones con roles', 'Entrevistas, negociaciones, inducciones y retroalimentación con roles y una guía. Sentir los nervios del entrevistado y la responsabilidad del entrevistador engancha más que cualquier lámina.', []],
        ['Casos de su comunidad', 'El taller de la esquina que no encuentra personal, la tienda donde todos renuncian, la fábrica que busca turnos: que propongan soluciones a problemas que conocen.', []],
        ['Egresados y metas públicas', 'Un exalumno que ya trabaja en Recursos Humanos o estudia una licenciatura afín vale más que cualquier discurso. Y una feria de empleo simulada o una expo de la carrera les da una meta para semanas de práctica.', []]
      ] },
      din: {
        BINGO: ['Ha tenido un trabajo de medio tiempo o de vacaciones', 'Ha ayudado en el negocio de su familia', 'Sabe qué es un currículum', 'Ha ido a una entrevista (de trabajo, beca o escuela)', 'Conoce a alguien que trabaja en una fábrica', 'Le gusta organizar fiestas o eventos', 'Ha sido jefe/a de grupo o capitán/a de equipo', 'Ha calmado una discusión entre amigos', 'Sabe hacer una suma en hoja de cálculo', 'Ha dado una clase o explicado un tema a alguien', 'Le gusta escuchar a los demás', 'Ha llenado una solicitud o un formulario oficial', 'Sabe qué es el aguinaldo', 'Ha cuidado a alguien enfermo', 'Le gusta hablar en público', 'Ha participado en un simulacro de sismo', 'Guarda sus papeles importantes en orden', 'Ha vendido algo', 'Habla un poco de otro idioma', 'Ha trabajado en equipo con alguien que no conocía', 'Quiere tener su propio negocio', 'Le gustaría trabajar en una empresa grande', 'Ha dado un consejo que funcionó', 'Ha participado en un voluntariado'],
        COMP: ['Organigrama', 'Perfil de puesto', 'Descripción de puesto', 'Vacante', 'Reclutamiento', 'Selección de personal', 'Entrevista', 'Currículum', 'Contrato individual de trabajo', 'Inducción', 'Expediente del trabajador', 'Capacitación', 'Detección de necesidades de capacitación', 'Evaluación del desempeño', 'Retroalimentación', 'Clima laboral', 'Rotación de personal', 'Ausentismo', 'Nómina', 'Salario diario', 'Aguinaldo', 'Prima vacacional', 'Vacaciones', 'Prestaciones', 'Finiquito', 'IMSS', 'Equipo de protección personal', 'Comisión de seguridad e higiene', 'Indicador', 'Bolsa de trabajo'],
        TABU: [['Organigrama', 'jefe', 'cuadros', 'puestos'], ['Entrevista', 'preguntas', 'candidato', 'trabajo'], ['Currículum', 'hoja', 'experiencia', 'datos'], ['Vacante', 'puesto', 'libre', 'anuncio'], ['Contrato', 'firma', 'acuerdo', 'papel'], ['Inducción', 'nuevo', 'bienvenida', 'primer día'], ['Capacitación', 'curso', 'aprender', 'enseñar'], ['Nómina', 'sueldo', 'pago', 'quincena'], ['Aguinaldo', 'diciembre', 'días', 'pago'], ['Vacaciones', 'descanso', 'días', 'año'], ['Clima laboral', 'ambiente', 'encuesta', 'compañeros'], ['Expediente', 'carpeta', 'documentos', 'trabajador'], ['Finiquito', 'renuncia', 'salir', 'pago'], ['Ausentismo', 'faltas', 'llegar', 'asistencia'], ['Evaluación', 'calificar', 'desempeño', 'medir'], ['Casco', 'cabeza', 'seguridad', 'proteger']],
        quiensoy: { t: '¿Qué concepto soy?', mat: 'Tarjetas impresas con conceptos de Recursos Humanos', para: 'Repasar los conceptos de la carrera describiendo para qué sirven.', alumnos: 'Toma una tarjeta sin verla y póntela en la frente. Haz preguntas de sí o no para adivinar qué concepto eres.', pasos: [[1, 'Reparte las tarjetas boca abajo.'], [12, 'Por turnos: preguntas de sí o no («¿soy un documento?», «¿tiene que ver con dinero?», «¿lo usa el reclutador?»).'], [2, 'Cada quien explica para qué sirve su concepto en una empresa.']] },
        tabu: { t: 'Tabú de RH' },
        bingo: { t: 'Bingo humano de RH' },
        reto: 'Reto de RH',
        retos: [
          ['rh-entrevista', '🎙️', 'Simulación de entrevista con roles', ['reto', 'comunicar', 'colaborar'], 25, 'media', 'Tríos', 'Una vacante ficticia impresa y una hoja de observación por trío',
            'Practicar una entrevista de selección desde los tres lados: quien pregunta, quien responde y quien observa.', 'En tríos: entrevistador/a, candidato/a y observador/a. El entrevistador usa la guía; el observador anota qué funcionó. Luego rotan.',
            [[3, 'Reparte la vacante ficticia (por ejemplo, «Auxiliar de almacén en Dulces La Canica») y explica los tres roles.'], [18, 'Tres rondas de 6 minutos: 4 de entrevista y 2 de comentarios del observador. Rotan los roles en cada ronda.'], [4, 'Comparten: ¿qué pregunta dio la mejor información?']],
            ['Entrevistador/a: usa la guía y pide ejemplos reales', 'Candidato/a: responde como tú mismo/a, sin inventar de más', 'Observador/a: anota una cosa que funcionó y una que mejorar', 'Rotan en cada ronda'], ['¿Qué pregunta te ayudó más a conocer al candidato?', '¿Qué preguntas no se deben hacer en una entrevista (edad, religión, si piensas tener hijos)? ¿Por qué?'], ['Que nadie cuente datos personales reales que no quiera: se vale inventar un personaje.'], ['colab']],
          ['rh-organigrama', '🗂️', 'Organigrama con tarjetas', ['reto', 'colaborar', 'repasar'], 15, 'media', 'Equipos de 4', 'Tarjetas o papelitos con nombres de puestos, cinta o una cartulina por equipo',
            'Entender niveles, áreas y líneas de autoridad armando el organigrama de una empresa ficticia.', 'Con las tarjetas de puestos, armen el organigrama de la empresa. Después cuelguen un puesto nuevo donde corresponda.',
            [[2, 'Reparte 12 tarjetas de puestos de una empresa ficticia (dirección, gerencias, jefaturas, auxiliares).'], [8, 'Arman el organigrama; a los 5 minutos les das un puesto nuevo («auxiliar de nómina») para que lo acomoden.'], [5, 'Comparan organigramas entre equipos y explican sus decisiones.']],
            ['Arriba la mayor autoridad', 'Agrupen por áreas', 'Las líneas muestran quién reporta a quién'], ['¿Por qué dos equipos acomodaron distinto el mismo puesto?', '¿Qué problemas hay si nadie sabe a quién reporta?'], [], ['colab']],
          ['rh-recibo', '🧾', 'Encuentra los errores del recibo de nómina', ['reto', 'repasar', 'perseverar'], 15, 'calma', 'Parejas', 'Un recibo de nómina ficticio impreso con 4 errores a propósito y calculadora',
            'Revisar un recibo de nómina con ojo crítico, como un auxiliar de nómina.', 'Este recibo tiene 4 errores. Encuéntrenlos, corríjanlos y expliquen cómo los encontraron.',
            [[2, 'Reparte el recibo (por ejemplo: salario diario × días que no da el sueldo, una suma de percepciones mal hecha, un periodo con fechas equivocadas y una deducción repetida).'], [9, 'En parejas lo revisan renglón por renglón y anotan la corrección.'], [4, 'Revisan juntos: ¿qué error encontraron todos y cuál casi nadie?']],
            ['Hay 4 errores a propósito', 'Revisen renglón por renglón', 'Anoten la corrección'], ['¿Qué revisas primero en un recibo de nómina?', '¿Qué le pasa a un trabajador si su recibo trae un error?'], ['Usa solo datos ficticios: nombre, RFC y CURP inventados.'], ['fb']],
          ['rh-aguinaldo', '🎁', 'Cálculo exprés de aguinaldo', ['reto', 'repasar'], 15, 'media', 'Parejas', 'Tarjetas con casos ficticios (salario diario y días trabajados) y calculadora',
            'Aplicar la regla del aguinaldo con casos distintos y en poco tiempo.', 'El aguinaldo mínimo es de 15 días de salario por año trabajado. Si no trabajó el año completo, se paga la parte proporcional. Resuelvan las tarjetas.',
            [[3, 'Explica la regla con un ejemplo: $300 diarios × 15 días = $4,500 por un año completo; medio año, la mitad.'], [9, 'Resuelven 4 tarjetas: año completo, medio año, 3 meses y un salario distinto.'], [3, 'Revisan resultados y la fórmula: salario diario × 15 × días trabajados ÷ 365.']],
            ['Aguinaldo mínimo: 15 días de salario por año', 'Si no trabajó el año completo: parte proporcional', 'Escriban la operación, no solo el resultado'], ['¿Por qué conviene revisar el contrato además de la ley?'], [], ['roediger']],
          ['rh-riesgos', '🦺', 'Mapa de riesgos del salón', ['reto', 'colaborar', 'crear'], 20, 'media', 'Equipos de 4', 'Una hoja o cartulina por equipo y colores',
            'Identificar riesgos reales de un espacio de trabajo y proponer cómo prevenirlos.', 'Dibujen el plano del salón (o del pasillo) y marquen con colores los riesgos que encuentren: eléctricos, de caída, de golpes, de incendio. Propongan una medida para cada uno.',
            [[3, 'Explica la idea de un mapa de riesgos y los colores de las señales de seguridad (rojo, amarillo, verde y azul).'], [12, 'Recorren el salón con la vista (sin tocar instalaciones), dibujan el plano y marcan riesgos con su medida preventiva.'], [5, 'Cada equipo presenta su riesgo más importante y su propuesta.']],
            ['Dibujen el plano', 'Marquen cada riesgo con un color y un símbolo', 'Escriban una medida para cada riesgo'], ['¿Cuál riesgo vieron todos los equipos?', '¿Quién debe encargarse de corregirlo en una empresa?'], ['Solo observar: nadie toca contactos, cables ni instalaciones.'], ['colab']],
          ['rh-conflicto', '⚖️', 'Negociar un conflicto con roles', ['reto', 'comunicar', 'empatia'], 20, 'media', 'Tríos', 'Tarjetas de caso con la versión de cada parte (ficticias)',
            'Practicar la mediación: escuchar a las dos partes, encontrar intereses y llegar a un acuerdo.', 'Dos personas tienen un conflicto en el trabajo (por ejemplo, quién cubre el turno del sábado). Tú, de Recursos Humanos, las ayudas a llegar a un acuerdo.',
            [[3, 'Reparte el caso: cada parte lee solo su tarjeta; el mediador lee la guía (escuchar, resumir, buscar opciones, acordar).'], [12, 'Mediación de 8 minutos y 4 de comentarios. Si hay tiempo, cambian el caso y los roles.'], [5, 'Comparten los acuerdos: ¿quedaron contentas las dos partes?']],
            ['Partes: defiendan su postura con respeto', 'Mediador/a: escucha, resume y busca opciones', 'Terminen con un acuerdo escrito'], ['¿Qué hizo el mediador que ayudó a bajar la tensión?', '¿Qué diferencia hay entre lo que alguien pide y lo que de verdad necesita?'], ['Casos ficticios: que nadie use un conflicto real del grupo.'], ['colab']],
          ['rh-perfil', '📋', 'Perfil de puesto relámpago', ['reto', 'crear', 'colaborar'], 20, 'calma', 'Equipos de 3', 'Formato de perfil de puesto (o una hoja dividida en secciones)',
            'Escribir un perfil de puesto claro: funciones, requisitos, competencias y condiciones.', 'Elijan un puesto de su comunidad (cajero/a, auxiliar de almacén, recepcionista) y escriban su perfil completo en 12 minutos.',
            [[3, 'Muestra las secciones: objetivo del puesto, funciones, escolaridad, experiencia, competencias, horario y sueldo.'], [12, 'Escriben el perfil.'], [5, 'Intercambian con otro equipo: ¿con este perfil sabrías a quién buscar?']],
            ['Objetivo y funciones del puesto', 'Requisitos: escolaridad, experiencia y competencias', 'Condiciones: horario y sueldo'], ['¿Qué requisito pusieron que podría dejar fuera a alguien sin razón (edad, sexo, apariencia)?'], ['Que no escriban requisitos discriminatorios: es una buena oportunidad para platicarlo.'], ['colab']],
          ['rh-clima', '🌡️', 'Tarjetas de clima laboral', ['reto', 'colaborar', 'empatia'], 20, 'calma', 'Equipos de 4', 'Tarjetas con situaciones de trabajo ficticias y una hoja con tres columnas',
            'Reconocer qué cosas suben o bajan el ambiente de trabajo y proponer acciones.', 'Lean cada tarjeta y acomódenla en «sube el clima», «lo baja» o «depende». Luego elijan dos que bajan el clima y propongan qué haría Recursos Humanos.',
            [[2, 'Reparte 12 tarjetas (por ejemplo: «el jefe da las gracias en público», «cambian el horario sin avisar», «hay comedor limpio»).'], [10, 'Clasifican y eligen dos situaciones para proponer una acción.'], [8, 'Cada equipo presenta una propuesta; el grupo vota la más realista.']],
            ['Clasifiquen: sube, baja o depende', 'Elijan dos que bajan el clima', 'Propongan una acción concreta y realista'], ['¿Cuál situación pusieron en «depende»? ¿De qué depende?', '¿Cómo medirías el clima en una empresa?'], [], ['colab']]
        ]
      }
    },

    /* ===================================================================================================
       BACHILLERATO GENERAL (asignaturas)
       =================================================================================================== */
    gen: {
      nombre: 'tu materia',
      vida: {
        AREAS: [
          { k: 'cie', n: 'Ciencias e ingeniería', ico: '🔬', it: ['Hacer un experimento y anotar lo que pasa', 'Resolver un problema con matemáticas', 'Diseñar algo que resuelva un problema de tu comunidad', 'Investigar cómo funciona la naturaleza o una máquina'] },
          { k: 'sal', n: 'Salud y bienestar', ico: '🩺', it: ['Aprender cómo funciona el cuerpo humano', 'Cuidar o atender a personas enfermas', 'Diseñar un plan de alimentación o ejercicio', 'Hacer pruebas de laboratorio para detectar enfermedades'] },
          { k: 'soc', n: 'Ciencias sociales y humanidades', ico: '📚', it: ['Investigar la historia de tu comunidad', 'Leer y comentar libros', 'Entrevistar a personas para entender un problema social', 'Enseñar o dar orientación a otros'] },
          { k: 'neg', n: 'Negocios y administración', ico: '💼', it: ['Hacer el presupuesto de un proyecto', 'Vender una idea o un producto', 'Organizar un evento de principio a fin', 'Poner tu propio negocio'] },
          { k: 'art', n: 'Artes y comunicación', ico: '🎨', it: ['Escribir historias, guiones o artículos', 'Diseñar carteles, logos o páginas', 'Grabar y editar videos o podcasts', 'Tocar, cantar, actuar o bailar'] },
          { k: 'tec', n: 'Tecnología y datos', ico: '💻', it: ['Programar una app o una página web', 'Analizar datos y hacer gráficas', 'Arreglar computadoras o celulares', 'Usar la inteligencia artificial para resolver un problema'] }
        ],
        RIASEC: {
          R: { mec: 'En la escuela: laboratorio, talleres, deportes, maquetas y proyectos donde se construye algo con las manos.', job: ['Técnico/a en mantenimiento o producción', 'Agronomía o veterinaria', 'Enfermería o técnico/a en urgencias', 'Ingeniería civil, mecánica o industrial'] },
          I: { mec: 'En la escuela: experimentos, problemas difíciles, investigación y preguntarse «¿por qué?».', job: ['Laboratorista clínico/a o químico/a', 'Medicina o biología', 'Análisis de datos', 'Ciencias exactas o investigación'] },
          A: { mec: 'En la escuela: redacción, diseño, música, teatro, video y proyectos con estilo propio.', job: ['Diseño gráfico o de modas', 'Comunicación y producción de contenidos', 'Arquitectura', 'Artes, música o letras'] },
          S: { mec: 'En la escuela: explicar a compañeros, trabajo en equipo, voluntariado y proyectos para la comunidad.', job: ['Docencia', 'Psicología o trabajo social', 'Enfermería, nutrición o fisioterapia', 'Orientación y recursos humanos'] },
          E: { mec: 'En la escuela: dirigir equipos, organizar eventos, debatir, vender y emprender proyectos.', job: ['Administración de empresas', 'Mercadotecnia y ventas', 'Derecho', 'Emprender tu propio negocio'] },
          C: { mec: 'En la escuela: apuntes ordenados, hojas de cálculo, registros, procedimientos y entregas a tiempo.', job: ['Contaduría o finanzas', 'Auxiliar administrativo/a', 'Logística y control de inventarios', 'Gestión de calidad'] }
        },
        HAB_ROL: { manual: 'Responsable de material y maquetas', logica: 'Analista de datos y cálculos', digital: 'Responsable de tecnología', creativa: 'Diseñador/a de la presentación', comunica: 'Vocero/a del equipo', equipo: 'Coordinador/a de apoyo', orden: 'Responsable de tiempos y entregas', lider: 'Líder del proyecto' }
      },
      conoce: {
        confianza: {
          t: 'Confianza para estudiar', ico: '📘',
          dims: [{ n: 'Lectura y comprensión', ico: '📖' }, { n: 'Escritura', ico: '✍️' }, { n: 'Matemáticas y razonamiento', ico: '🧮' }, { n: 'Investigar y usar fuentes', ico: '🔎' }, { n: 'Organización y estudio', ico: '🗓️' }, { n: 'Exponer y trabajar en equipo', ico: '🗣️' }],
          items: [
            [0, 'Entender la idea principal de un texto de una página.'], [1, 'Escribir un párrafo claro con una idea y sus argumentos.'], [2, 'Resolver un problema de matemáticas con varios pasos.'], [3, 'Encontrar información confiable en internet para una tarea.'], [4, 'Organizar mi semana para entregar mis tareas a tiempo.'], [5, 'Exponer un tema frente al grupo durante 5 minutos.'],
            [0, 'Hacer un resumen o un mapa mental de lo que leí.'], [1, 'Revisar y corregir mi propio texto antes de entregarlo.'], [2, 'Leer e interpretar una gráfica o una tabla.'], [3, 'Distinguir una noticia falsa de una verdadera.'], [4, 'Estudiar para un examen sin dejarlo para el último día.'], [5, 'Ponerme de acuerdo con mi equipo y cumplir mi parte.']
          ],
          guia: { mide: 'Autoeficacia: qué tan capaz se siente en 6 habilidades para estudiar que sirven en cualquier materia.', noMide: 'Lo que sabe hacer de verdad. Hay quien sabe mucho y se tiene poca confianza, y al revés.', leer: 'Las habilidades con poca confianza son donde conviene enseñar con pasos chicos y éxitos rápidos. Compara con lo que ves en sus trabajos y exámenes.', ayudar: ['La confianza crece con logros reales: tareas cortas que sí salen antes de las largas.', 'Que vea a un compañero parecido a él lograrlo (modelos cercanos).', 'Retroalimentación concreta: «tu párrafo convence porque das un ejemplo…».', 'En equipos, junta a quien tiene confianza en una habilidad con quien no.'], fuente: 'Bandura, A. (1997). Self-efficacy: The exercise of control. Frases propias de Profe+.' }
        },
        icar: [
          'Encontrar patrones: sucesiones en matemáticas, tendencias en una gráfica, ciclos en la naturaleza y en la historia.',
          'Lógica visual: leer tablas, diagramas, mapas y esquemas, y descubrir la regla que los ordena.',
          'Imaginar en el espacio: geometría, mapas, moléculas, el cuerpo humano y el diseño de maquetas.',
          'Comprender lecturas, argumentar, seguir instrucciones, aprender otro idioma y explicar con tus propias palabras.'
        ]
      },
      frases: [
        ['La educación es el arma más poderosa que puedes usar para cambiar el mundo.', 'Nelson Mandela'],
        ['Un niño, un maestro, un libro y una pluma pueden cambiar el mundo.', 'Malala Yousafzai'],
        ['Enseñar no es transferir conocimiento, sino crear las posibilidades de su producción o de su construcción.', 'Paulo Freire'],
        ['Los hombres, mientras enseñan, aprenden.', 'Séneca'],
        ['Equivocarse en clase es parte de aprender, no lo contrario.', 'Dicho del aula'],
        ['Una pregunta bien hecha vale más que diez respuestas memorizadas.', 'Dicho del aula'],
        ['Hoy no lo entiendes todavía; esa palabra, «todavía», lo cambia todo.', 'Dicho del aula'],
        ['Lo que explicas con tus palabras ya es tuyo.', 'Dicho del aula'],
        ['El que pregunta se ve curioso un minuto; el que no, se queda con la duda toda la vida.', 'Dicho del aula'],
        ['Estudiar un poco cada día rinde más que una desvelada antes del examen.', 'Dicho del aula'],
        ['Cada materia es una lente nueva para mirar el mismo mundo.', 'Dicho del aula'],
        ['No se trata de ser el mejor del grupo, sino mejor que ayer.', 'Dicho del aula'],
        ['Leer es viajar sin pagar pasaje.', 'Dicho del aula'],
        ['Un error corregido enseña más que un acierto por suerte.', 'Dicho del aula'],
        ['Las matemáticas no se ven: se hacen.', 'Dicho del aula'],
        ['La historia no es solo lo que pasó: es por qué hoy vivimos así.', 'Dicho del aula'],
        ['Un idioma nuevo es una puerta nueva.', 'Dicho del aula'],
        ['La ciencia empieza cuando dices «no sé, vamos a averiguarlo».', 'Dicho del aula'],
        ['Antes de compartir, verifica.', 'Dicho del aula'],
        ['Tus apuntes de hoy son tu maestro particular del examen.', 'Dicho del aula'],
        ['Un buen equipo no es el que piensa igual, sino el que se escucha.', 'Dicho del aula'],
        ['Lo difícil se hace hoy; lo imposible, con un poco más de práctica.', 'Dicho del aula'],
        ['Si lo puedes dibujar, lo empiezas a entender.', 'Dicho del aula'],
        ['La duda no es debilidad: es el principio del aprendizaje.', 'Dicho del aula'],
        ['Nadie nace sabiendo; todos nacemos aprendiendo.', 'Dicho del aula'],
        ['Una buena clase no termina en el timbre: termina en una pregunta que te llevas.', 'Dicho del aula'],
        ['Primero entiende, luego memoriza lo que haga falta.', 'Dicho del aula'],
        ['El esfuerzo no siempre se ve en la calificación, pero siempre se queda en ti.', 'Dicho del aula'],
        ['Explicarle a un compañero es estudiar dos veces.', 'Dicho del aula'],
        ['El reloj no estudia por ti: organiza tu tiempo.', 'Dicho del aula'],
        ['Cada tema que aprendes hoy es una herramienta para un problema que todavía no conoces.', 'Dicho del aula'],
        ['La lectura de hoy es la conversación inteligente de mañana.', 'Dicho del aula'],
        ['No compares tu capítulo uno con el capítulo veinte de otra persona.', 'Dicho del aula'],
        ['Los datos no opinan; las personas sí. Aprende a distinguir.', 'Dicho del aula'],
        ['Un borrador feo es mejor que una hoja en blanco perfecta.', 'Dicho del aula'],
        ['Preguntar «¿para qué me sirve esto?» es el primer paso para que te sirva.', 'Dicho del aula'],
        ['Aprender es como ir al gimnasio: lo que cuesta es lo que te hace más fuerte.', 'Dicho del aula'],
        ['El salón es el lugar más seguro para equivocarse; aprovéchalo.', 'Dicho del aula'],
        ['Pequeños avances diarios hacen grandes cambios al final del semestre.', 'Dicho del aula'],
        ['Enseñar es sembrar cosas que a veces florecen años después.', 'Dicho del aula']
      ],
      profe: { t: 'Que se enamoren de tu materia', ico: '💡', items: [
        ['Que ellos escriban para qué les sirve', 'Al cerrar un tema: 2 o 3 renglones de cómo usarían lo visto en su casa, su comunidad o la carrera que quieren («¿Para qué me sirve esto?»). Funciona más si lo escriben ellos que si se los dices tú.', ['hulleman']],
        ['Trae a quien usa tu materia en su trabajo', 'Charlas cortas de personas que usan tu materia todos los días (una enfermera que calcula dosis, un periodista, una ingeniera, un guía de turistas). En persona o por videollamada, sobre todo para los que dudan.', ['kash', 'kash16']],
        ['Empieza con un misterio', 'Una pregunta intrigante, un dato sorprendente o un objeto real al inicio del tema: la curiosidad abre la puerta al contenido.', []],
        ['Conecta con su mundo', 'Ejemplos de su comunidad, sus redes, su música o su deporte. El «para qué» y el «dónde lo veo» enganchan más que el «qué».', []],
        ['Que produzcan algo real', 'Un video corto, un cartel para la escuela, una encuesta a su colonia, un experimento casero: un producto que otros vean les da sentido a semanas de trabajo.', []],
        ['Comparte por qué a ti te gusta', 'Cuéntales cómo te enamoraste de tu materia y qué te sigue sorprendiendo. El entusiasmo genuino del profe se contagia.', []]
      ] },
      din: {
        BINGO: ['Ha leído un libro completo por gusto', 'Le gustan las matemáticas', 'Ha hecho un experimento en casa', 'Habla un poco de inglés u otro idioma', 'Conoce una historia antigua de su comunidad', 'Toca un instrumento', 'Juega un deporte en equipo', 'Le gusta dibujar', 'Ha cocinado una receta completa', 'Ha visto un eclipse o una lluvia de estrellas', 'Sabe hacer una gráfica en la computadora', 'Ha hecho un video o un podcast', 'Ha ayudado a alguien a estudiar', 'Le gustan los rompecabezas o acertijos', 'Ha visitado un museo', 'Ha plantado algo que creció', 'Ha participado en un concurso escolar', 'Sabe qué carrera quiere estudiar', 'Ha hablado frente a mucha gente', 'Ha ganado una discusión con argumentos', 'Ha visitado otro estado', 'Escribe o le gusta escribir', 'Le gustan las series o películas de historia', 'Ha hecho trabajo voluntario'],
        COMP: ['Célula', 'Fotosíntesis', 'ADN', 'Ecosistema', 'Átomo', 'Molécula', 'Tabla periódica', 'Reacción química', 'Energía', 'Gravedad', 'Velocidad', 'Fracción', 'Porcentaje', 'Ecuación', 'Variable', 'Teorema de Pitágoras', 'Promedio', 'Probabilidad', 'Gráfica', 'Metáfora', 'Argumento', 'Párrafo', 'Sinónimo', 'Verbo', 'Fuente primaria', 'Línea del tiempo', 'Mapa', 'Presupuesto', 'Hipótesis', 'Experimento'],
        TABU: [['Fotosíntesis', 'planta', 'luz', 'oxígeno'], ['Célula', 'vida', 'pequeña', 'núcleo'], ['Átomo', 'electrón', 'materia', 'pequeño'], ['Ecuación', 'igual', 'incógnita', 'resolver'], ['Porcentaje', 'cien', 'descuento', 'por ciento'], ['Promedio', 'sumar', 'dividir', 'calificación'], ['Gravedad', 'caer', 'Tierra', 'peso'], ['Metáfora', 'comparar', 'poesía', 'como'], ['Verbo', 'acción', 'palabra', 'conjugar'], ['Mapa', 'lugar', 'país', 'ubicación'], ['Línea del tiempo', 'fechas', 'historia', 'orden'], ['Hipótesis', 'suposición', 'experimento', 'probar'], ['Presupuesto', 'dinero', 'gastos', 'plan'], ['Ecosistema', 'animales', 'plantas', 'ambiente'], ['Gráfica', 'datos', 'barras', 'dibujo'], ['Energía', 'luz', 'movimiento', 'calor']],
        quiensoy: { t: '¿Qué concepto soy?', mat: 'Tarjetas impresas con conceptos del tema (o de varias materias)', para: 'Repasar conceptos describiendo qué son y para qué sirven.', alumnos: 'Toma una tarjeta sin verla y póntela en la frente. Haz preguntas de sí o no para adivinar qué concepto eres.', pasos: [[1, 'Reparte las tarjetas boca abajo (puedes escribir conceptos de tu tema en tarjetas en blanco).'], [12, 'Por turnos: preguntas de sí o no («¿soy de ciencias?», «¿se puede medir?», «¿tengo que ver con números?»).'], [2, 'Cada quien explica su concepto con un ejemplo.']] },
        tabu: { t: 'Tabú del tema' },
        bingo: { t: 'Bingo humano' },
        reto: 'Reto rápido',
        retos: [
          ['gen-fermi', '🧮', 'Estimación relámpago', ['reto', 'colaborar', 'perseverar'], 15, 'media', 'Equipos de 3', 'Hojas, calculadora y, si quieres, un vaso y un puño de arroz o frijol',
            'Razonar con datos incompletos: estimar una cantidad grande partiendo en pasos pequeños.', 'Estimen una cantidad imposible de contar (por ejemplo, cuántos granos de arroz caben en un vaso o cuántas hojas de cuaderno usa el grupo en un semestre). Escriban sus pasos y sus supuestos.',
            [[2, 'Plantea la pregunta y muestra un ejemplo de cómo partirla en pasos.'], [9, 'Por equipo: escriben supuestos, hacen cálculos y llegan a un número.'], [4, 'Comparan resultados: ¿qué supuesto cambió más el resultado? Si hay vaso y arroz, comprueben.']],
            ['Partan la pregunta en pasos pequeños', 'Escriban cada supuesto', 'Un número final con su explicación'], ['¿Cuál equipo se acercó más y por qué?', '¿Dónde se usan estimaciones así en la vida real?'], [], ['colab']],
          ['gen-linea', '📏', 'Línea del tiempo humana', ['reto', 'repasar', 'activar'], 10, 'media', 'Todo el grupo', 'Tarjetas con eventos, pasos de un proceso o etapas del tema (una por alumno)',
            'Ordenar hechos, pasos o etapas moviéndose y discutiendo, en cualquier materia.', 'Cada quien recibe una tarjeta. Sin hablar al principio, formen una fila en el orden correcto. Luego revisen en voz alta.',
            [[1, 'Reparte las tarjetas (fechas de historia, pasos del método científico, etapas de un proceso, partes de un ensayo).'], [5, 'Se ordenan en fila: 2 minutos sin hablar y luego pueden platicar.'], [4, 'Cada quien lee su tarjeta en orden; el grupo corrige lo que esté fuera de lugar.']],
            ['Lee tu tarjeta', 'Busca tu lugar en la fila', 'Prepárate para explicar por qué vas ahí'], ['¿Qué tarjeta fue la más difícil de acomodar?'], ['Que caminen sin empujarse; si el salón es chico, ordenen las tarjetas sobre el pizarrón.'], ['watson', 'roediger']],
          ['gen-explica', '🧒', 'Explícalo para un niño de 10 años', ['reto', 'comunicar', 'repasar'], 15, 'calma', 'Parejas', 'Hoja',
            'Comprobar si de verdad entendieron un concepto al explicarlo con palabras sencillas.', 'Explica el concepto a tu pareja como si tuviera 10 años: sin palabras técnicas y con un ejemplo de la vida diaria. Tu pareja dice dónde se perdió.',
            [[2, 'Elige 2 conceptos del tema y muestra un ejemplo de explicación sencilla.'], [9, 'Cada quien explica uno (3 minutos) y recibe comentarios (1 minuto); luego cambian. Escriben su mejor versión en 3 renglones.'], [4, 'Dos parejas leen su explicación; el grupo vota la más clara.']],
            ['Sin palabras técnicas', 'Con un ejemplo de la vida diaria', 'Tu pareja dice dónde se perdió'], ['¿Qué parte del concepto fue difícil de explicar sencillo? Esa es la que hay que repasar.'], [], ['roediger', 'perry']],
          ['gen-examen', '📝', 'Fabrica el examen', ['reto', 'repasar', 'colaborar'], 20, 'media', 'Equipos de 3 o 4', 'Hojas',
            'Repasar escribiendo preguntas: para hacer una buena pregunta hay que entender el tema.', 'Escriban 3 preguntas tipo examen del tema con su respuesta. Luego intercambien con otro equipo y respondan sus preguntas.',
            [[2, 'Explica: una pregunta de opción múltiple, una abierta y una de aplicar el tema a un caso.'], [8, 'Escriben sus 3 preguntas con respuesta.'], [7, 'Intercambian y responden las del otro equipo.'], [3, 'Cada equipo califica y comenta: ¿la pregunta estaba clara?']],
            ['3 preguntas: opción múltiple, abierta y de aplicar', 'Escriban también la respuesta', 'Intercambien y respondan'], ['¿Qué pregunta les pareció la mejor y por qué?'], ['Puedes guardar las mejores preguntas para tu banco del tema.'], ['roediger', 'colab']],
          ['gen-fuentes', '🕵️', 'Detective de fuentes', ['reto', 'colaborar', 'perseverar'], 20, 'calma', 'Parejas', 'Tres o cuatro titulares o publicaciones impresas sobre el tema (una falsa o engañosa)',
            'Distinguir información confiable de información falsa o engañosa antes de usarla en una tarea.', 'Revisen cada publicación con 4 preguntas: ¿quién lo dice?, ¿cuándo?, ¿qué pruebas da?, ¿lo dicen otras fuentes confiables? Decidan cuál es confiable.',
            [[3, 'Reparte las publicaciones y escribe en el pizarrón las 4 preguntas.'], [12, 'Revisan y anotan sus razones; si hay internet, buscan una segunda fuente.'], [5, 'Comparten veredictos y revelas cuál era falsa y por qué.']],
            ['¿Quién lo dice?', '¿Cuándo se publicó?', '¿Qué pruebas da?', '¿Lo confirman otras fuentes confiables?'], ['¿Qué pista te hizo dudar?', '¿Qué vas a revisar antes de usar una página en tu próxima tarea?'], ['Elige temas del curso, sin política ni religión, y evita publicaciones que ridiculicen a personas reales.'], ['colab']],
          ['gen-infografia', '🖼️', 'Infografía en media hoja', ['reto', 'crear', 'repasar'], 25, 'calma', 'Parejas', 'Media hoja o cartulina, colores',
            'Resumir lo esencial de un tema en un formato visual que otros entiendan.', 'Hagan una infografía del tema en media hoja: un título, 3 ideas clave, un dato o número y un dibujo o esquema.',
            [[3, 'Muestra un ejemplo y las partes que debe llevar.'], [15, 'Diseñan su infografía.'], [7, 'Galería: pegan las infografías y todos las recorren dejando una estrella en la más clara.']],
            ['Título que diga el tema', '3 ideas clave, pocas palabras', 'Un dato o número y un dibujo o esquema'], ['¿Qué hizo más clara la infografía con más estrellas?'], [], ['colab']]
        ]
      }
    }
  };
})();
