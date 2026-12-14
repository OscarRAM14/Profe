/* Profe+ · Pensamiento matemático IV. Trigonometría y geometría analítica (4° semestre, Modelo Educativo 2025).
   Contenidos del programa COSFAC 2025: punto, recta, tipos de recta (tangente, secante), construcción de figuras, circunferencia,
   razones trigonométricas, demostraciones de identidades, ecuación de la recta y estudio de fenómenos periódicos.
   El reparto en 3 parciales es propuesta de Profe+ para 4 h a la semana; ajústalo a la planeación de tu academia.
   Banco: ['vf', pregunta, verdadero?, explicación] · ['om', pregunta, correcta, distractor, distractor, distractor] · ['ab', pregunta, respuesta modelo].
   «gen» son problemas de c4-gen.js que cambian en cada versión. */
window.E = window.E || {};
(function (E) {
  'use strict';
  const C4 = E.C4 = E.C4 || {};
  C4['bt4-pm4'] = {
    id: 'bt4-pm4', n: 'Pensamiento matemático IV', sub: 'Trigonometría y geometría analítica', horas: 4,
    meta: 'Comprender razones, proporciones y fenómenos periódicos con la trigonometría, y representar y analizar algebraicamente rectas y circunferencias con la geometría analítica.',
    fuente: 'SEP/SEMS-COSFAC (2025). Programa de Pensamiento Matemático, Modelo Educativo 2025, tabla 4 (Pensamiento matemático IV). Orden por parcial: propuesta de Profe+.',
    parciales: [
      {
        n: 1, t: 'Geometría y razones trigonométricas',
        props: ['Comprende el punto, la recta y la circunferencia para representar y construir figuras.', 'Analiza la relación entre los lados y los ángulos de un triángulo rectángulo para establecer razones trigonométricas.', 'Resuelve triángulos rectángulos en situaciones de su entorno.'],
        temas: [
          {
            id: 'pm4-rectas', titulo: 'Punto, recta y circunferencia', dur: '4 clases de 50 min',
            objetivo: 'Que distingan los elementos básicos de la geometría y las posiciones de una recta respecto a una circunferencia.',
            explica: ['El punto marca una posición y no tiene tamaño. Con dos puntos queda definida una sola recta, que es infinita; si la cortamos en dos puntos tenemos un segmento, y si la cortamos en uno, una semirrecta.', 'Una recta y una circunferencia pueden no tocarse (exterior), tocarse en un punto (tangente) o cortarse en dos (secante). La tangente siempre es perpendicular al radio en el punto de contacto: esa idea se usa en poleas, engranes y curvas de carretera.'],
            pantalla: ['Punto: solo posición, sin medida', 'Recta: infinita; dos puntos la definen', 'Segmento: tiene principio y fin; semirrecta: solo principio', 'Rectas paralelas no se cortan; perpendiculares forman 90°', 'Secante: corta la circunferencia en 2 puntos', 'Tangente: la toca en 1 punto y es perpendicular al radio', 'Elementos: centro, radio, diámetro = 2r, cuerda y arco'],
            clave: [['Radio', 'Del centro a cualquier punto de la circunferencia'], ['Diámetro', 'Cuerda que pasa por el centro: mide 2r'], ['Cuerda', 'Segmento que une dos puntos de la circunferencia'], ['Tangente', 'Recta que toca la circunferencia en un solo punto'], ['Secante', 'Recta que corta la circunferencia en dos puntos']],
            ejemplo: { titulo: 'Banda y polea', pasos: ['La banda de un motor sale de la polea sin cortarla: es tangente.', 'En el punto donde la banda deja la polea, el radio forma 90° con la banda.', 'Si la polea tiene 12 cm de diámetro, su radio es 6 cm.'], resultado: 'Tangente ⟂ radio, y r = d / 2.' },
            preguntas: [['¿Cuántos puntos tiene en común una recta tangente con la circunferencia?', 'Uno.'], ['Si el radio mide 7 cm, ¿cuánto mide el diámetro?', '14 cm.'], ['¿Qué ángulo forman el radio y la tangente en el punto de contacto?', '90°.']],
            errores: ['Confundir cuerda con diámetro (el diámetro es la cuerda más larga y pasa por el centro).', 'Decir que la tangente "corta" la circunferencia.', 'Usar el diámetro en lugar del radio en las fórmulas.'],
            vida: 'Las curvas de una carretera, las bandas de transmisión y los engranes se diseñan con tangentes y circunferencias.',
            plan: { hrs: 6, act: 'Construcción con regla y compás: circunferencia, radio, cuerda, secante y tangente; medir con transportador el ángulo radio-tangente.', ev: 'Hoja de construcciones con elementos señalados.' }
          },
          {
            id: 'pm4-razones', titulo: 'Razones trigonométricas', dur: '5 clases de 50 min',
            objetivo: 'Que calculen seno, coseno y tangente a partir de los lados de un triángulo rectángulo.',
            explica: ['En un triángulo rectángulo, cada ángulo agudo tiene un cateto opuesto (enfrente), un cateto adyacente (a su lado) y la hipotenusa (frente al ángulo recto). Las razones trigonométricas comparan esos lados.', 'Lo importante es que la razón no depende del tamaño del triángulo: todos los triángulos rectángulos con el mismo ángulo son semejantes, así que tienen las mismas razones. Por eso una calculadora puede darnos sen 35° sin saber de qué triángulo hablamos.'],
            pantalla: ['sen A = cateto opuesto / hipotenusa', 'cos A = cateto adyacente / hipotenusa', 'tan A = cateto opuesto / cateto adyacente', 'Truco: SOH · CAH · TOA', 'Recíprocas: csc = 1/sen, sec = 1/cos, cot = 1/tan', 'Ángulos notables: sen 30° = 0.5, tan 45° = 1, cos 60° = 0.5'],
            clave: [['Cateto opuesto', 'El lado que está enfrente del ángulo'], ['Cateto adyacente', 'El lado que forma el ángulo junto con la hipotenusa'], ['Hipotenusa', 'El lado más largo, frente al ángulo recto'], ['Semejanza', 'Mismos ángulos → mismas razones']],
            ejemplo: { titulo: 'Triángulo 3-4-5', pasos: ['Opuesto a A = 3, adyacente = 4, hipotenusa = 5.', 'sen A = 3/5 = 0.6', 'cos A = 4/5 = 0.8', 'tan A = 3/4 = 0.75'], resultado: 'Con la calculadora en grados: A = sen⁻¹(0.6) ≈ 36.87°.' },
            preguntas: [['¿Qué razón usa el cateto opuesto y el adyacente?', 'La tangente.'], ['Si sen A = 0.5, ¿cuánto mide A?', '30°.'], ['¿Por qué sen A nunca puede ser mayor que 1?', 'Porque el cateto opuesto nunca es más largo que la hipotenusa.']],
            errores: ['Cambiar opuesto y adyacente según el ángulo que se mira.', 'Tener la calculadora en radianes (RAD) en vez de grados (DEG).', 'Escribir "sen" sin el ángulo: es sen A, no solo sen.'],
            vida: 'Las rampas de acceso, los techos de dos aguas y los brazos robóticos se calculan con razones trigonométricas.',
            plan: { hrs: 8, act: 'Medir 3 triángulos semejantes de distinto tamaño, calcular sus razones y comparar; práctica con calculadora en modo DEG.', ev: 'Tabla de razones y conclusión sobre semejanza.' }
          },
          {
            id: 'pm4-resolver', titulo: 'Resolver triángulos rectángulos: elevación y depresión', dur: '5 clases de 50 min',
            objetivo: 'Que calculen lados y ángulos desconocidos en problemas reales con ángulos de elevación y de depresión.',
            explica: ['Resolver un triángulo es encontrar todos sus lados y ángulos. Con un lado y un ángulo agudo, o con dos lados, ya se puede: elegimos la razón que relaciona lo que sabemos con lo que buscamos.', 'El ángulo de elevación se mide desde la horizontal hacia arriba (mirar la punta de un edificio); el de depresión, desde la horizontal hacia abajo (mirar un barco desde un faro). Son iguales cuando se ven desde los dos extremos de la misma línea de visión.'],
            pantalla: ['1. Dibuja y marca lo que sabes y lo que buscas', '2. Elige la razón que los relaciona (SOH-CAH-TOA)', '3. Despeja y calcula con la calculadora en grados', 'Para un ángulo: usa sen⁻¹, cos⁻¹ o tan⁻¹', 'Elevación: hacia arriba desde la horizontal', 'Depresión: hacia abajo desde la horizontal'],
            clave: [['Ángulo de elevación', 'Entre la horizontal y la línea de visión hacia arriba'], ['Ángulo de depresión', 'Entre la horizontal y la línea de visión hacia abajo'], ['Función inversa', 'Da el ángulo a partir de la razón: tan⁻¹(0.75) ≈ 36.87°']],
            ejemplo: { titulo: 'La altura del edificio', pasos: ['Estoy a 20 m del edificio y veo la azotea con 35° de elevación.', 'Busco el opuesto (altura) y conozco el adyacente (20 m): uso tangente.', 'h = 20 · tan 35° = 20 · 0.7002', 'h ≈ 14.0 m'], resultado: 'Si mis ojos están a 1.6 m del piso, el edificio mide ≈ 15.6 m.' },
            preguntas: [['Una escalera de 5 m forma 60° con el piso. ¿A qué altura llega?', '5 · sen 60° ≈ 4.33 m.'], ['¿Qué razón uso si conozco la hipotenusa y busco el cateto adyacente?', 'El coseno.'], ['¿Cómo encuentro un ángulo si sé que tan A = 1?', 'A = tan⁻¹(1) = 45°.']],
            errores: ['Olvidar sumar la altura de los ojos del observador.', 'Medir el ángulo desde la vertical en lugar de la horizontal.', 'Redondear antes de terminar el cálculo.'],
            vida: 'Topógrafos, constructores y técnicos de telecomunicaciones miden alturas y distancias que no pueden recorrer con cinta.',
            plan: { hrs: 7, act: 'Práctica en el patio: clinómetro hecho con transportador y popote para medir la altura de un poste o del edificio de la escuela.', ev: 'Reporte de la medición con dibujo, cálculo y comparación entre equipos.' }
          }
        ],
        banco: [
          ['vf', 'La tangente a una circunferencia es perpendicular al radio en el punto de contacto.', true, 'Siempre forman 90°.'],
          ['vf', 'Una recta secante toca a la circunferencia en un solo punto.', false, 'La secante la corta en dos puntos; la que la toca en uno es la tangente.'],
          ['vf', 'El diámetro mide el doble del radio.', true, 'd = 2r.'],
          ['vf', 'Una recta tiene principio y fin.', false, 'La recta es infinita; el segmento es el que tiene principio y fin.'],
          ['vf', 'El seno de un ángulo agudo puede valer 1.5.', false, 'En un triángulo rectángulo el opuesto nunca supera a la hipotenusa, así que sen ≤ 1.'],
          ['vf', 'Dos triángulos rectángulos con los mismos ángulos tienen las mismas razones trigonométricas.', true, 'Son semejantes: sus lados son proporcionales.'],
          ['vf', 'tan 45° = 1.', true, 'En un triángulo rectángulo isósceles los catetos son iguales.'],
          ['vf', 'El ángulo de depresión se mide desde la vertical hacia abajo.', false, 'Se mide desde la horizontal hacia abajo.'],
          ['vf', 'La hipotenusa es el lado más largo del triángulo rectángulo.', true, 'Está frente al ángulo de 90°.'],
          ['vf', 'cos 60° = 0.5.', true, 'Es un valor de los ángulos notables.'],
          ['om', '¿Cómo se llama el segmento que une dos puntos de la circunferencia sin pasar necesariamente por el centro?', 'Cuerda', 'Radio', 'Tangente', 'Arco'],
          ['om', 'Si una circunferencia tiene 18 cm de diámetro, su radio mide:', '9 cm', '36 cm', '18 cm', '6 cm'],
          ['om', '¿Cuántos puntos definen una recta?', 'Dos', 'Uno', 'Tres', 'Infinitos'],
          ['om', 'Una recta que no toca a la circunferencia se llama:', 'Exterior', 'Tangente', 'Secante', 'Diametral'],
          ['om', 'Dos rectas que forman un ángulo de 90° son:', 'Perpendiculares', 'Paralelas', 'Tangentes', 'Coincidentes'],
          ['om', 'En un triángulo rectángulo, sen A es:', 'Cateto opuesto / hipotenusa', 'Cateto adyacente / hipotenusa', 'Cateto opuesto / cateto adyacente', 'Hipotenusa / cateto opuesto'],
          ['om', 'En un triángulo rectángulo, cos A es:', 'Cateto adyacente / hipotenusa', 'Cateto opuesto / hipotenusa', 'Cateto opuesto / cateto adyacente', 'Hipotenusa / cateto adyacente'],
          ['om', 'La razón recíproca del coseno es:', 'Secante', 'Cosecante', 'Cotangente', 'Tangente'],
          ['om', 'sen 30° vale:', '0.5', '0.866', '1', '0.707'],
          ['om', 'Si sen A = 0.6 y cos A = 0.8, entonces tan A vale:', '0.75', '1.33', '0.48', '1.4'],
          ['om', '¿En qué modo debe estar la calculadora para trabajar con grados?', 'DEG', 'RAD', 'GRAD', 'STAT'],
          ['om', 'Conozco la hipotenusa y el ángulo, y busco el cateto opuesto. Uso:', 'Seno', 'Coseno', 'Tangente', 'Cotangente'],
          ['om', 'Conozco los dos catetos y busco un ángulo. Uso:', 'tan⁻¹ (cateto opuesto / cateto adyacente)', 'sen⁻¹ (adyacente / opuesto)', 'cos⁻¹ (opuesto / adyacente)', 'El teorema de Pitágoras'],
          ['om', 'Una rampa sube 1 m en una distancia horizontal de 12 m. Su ángulo de inclinación es aproximadamente:', '4.8°', '12°', '85.2°', '1°'],
          ['om', 'Desde un faro de 30 m se ve un barco con 20° de depresión. ¿Qué razón relaciona la altura del faro y la distancia al barco?', 'Tangente', 'Seno', 'Coseno', 'Secante'],
          ['om', 'Si tan A = 1, el triángulo rectángulo es:', 'Isósceles (catetos iguales)', 'Equilátero', 'Escaleno', 'Obtusángulo'],
          ['om', 'sen 60° es aproximadamente:', '0.866', '0.5', '1.732', '0.577'],
          ['om', 'Una escalera de 6 m forma 60° con el piso. ¿A qué distancia de la pared está su base?', '3 m', '5.2 m', '6 m', '10.4 m'],
          ['ab', 'Explica con tus palabras por qué la razón sen A no cambia si dibujas el mismo triángulo más grande.', 'Porque los triángulos son semejantes: los lados crecen en la misma proporción, así que el cociente opuesto/hipotenusa se mantiene.'],
          ['ab', 'Describe cómo medirías la altura de un poste usando un transportador, una cinta métrica y la trigonometría.', 'Me paro a una distancia medida, mido el ángulo de elevación a la punta, calculo h = d · tan θ y le sumo la altura de mis ojos.'],
          ['ab', 'Dibuja una circunferencia con una secante, una tangente y una recta exterior y explica la diferencia.', 'Secante: 2 puntos de contacto; tangente: 1 punto y perpendicular al radio; exterior: 0 puntos.'],
          ['ab', '¿Qué significa SOH-CAH-TOA? Escribe las tres razones.', 'Seno = Opuesto/Hipotenusa, Coseno = Adyacente/Hipotenusa, Tangente = Opuesto/Adyacente.'],
          ['ab', 'Una escalera de 4 m está recargada en la pared y su base está a 1.5 m. Calcula el ángulo que forma con el piso.', 'cos A = 1.5/4 = 0.375 → A = cos⁻¹(0.375) ≈ 68°.'],
          ['ab', 'Da un ejemplo de tu casa o de tu escuela donde haya una tangente a una circunferencia.', 'Respuesta libre: la banda de un ventilador o la llanta sobre el piso (el piso es tangente a la rueda).']
        ],
        gen: ['pm-hip', 'pm-razon', 'pm-elev', 'pm-hip', 'pm-razon', 'pm-elev']
      },
      {
        n: 2, t: 'Identidades, leyes de senos y cosenos y fenómenos periódicos',
        props: ['Demuestra identidades trigonométricas a partir del círculo unitario.', 'Resuelve triángulos oblicuángulos con las leyes de senos y cosenos.', 'Modela fenómenos periódicos con funciones trigonométricas.'],
        temas: [
          {
            id: 'pm4-identidades', titulo: 'Círculo unitario e identidades trigonométricas', dur: '5 clases de 50 min',
            objetivo: 'Que ubiquen el seno y el coseno en el círculo unitario y demuestren identidades sencillas.',
            explica: ['En una circunferencia de radio 1 con centro en el origen, el punto que forma un ángulo θ con el eje x tiene coordenadas (cos θ, sen θ). Así las razones dejan de depender de un triángulo y funcionan para cualquier ángulo, incluso mayores de 90°.', 'Como ese punto está a distancia 1 del origen, por Pitágoras sen²θ + cos²θ = 1: la identidad fundamental. Las demás se obtienen dividiendo o sustituyendo. Demostrar una identidad es transformar un lado hasta que quede igual al otro.'],
            pantalla: ['Círculo unitario: punto (cos θ, sen θ)', 'Identidad fundamental: sen²θ + cos²θ = 1', 'tan θ = sen θ / cos θ', '1 + tan²θ = sec²θ', 'Signos: I todas +, II sen +, III tan +, IV cos +', '180° = π radianes'],
            clave: [['Identidad', 'Igualdad que se cumple para todos los ángulos'], ['Radián', 'Ángulo cuyo arco mide lo mismo que el radio'], ['Cuadrante', 'Cada cuarto del plano cartesiano'], ['Demostrar', 'Transformar un lado con identidades conocidas hasta llegar al otro']],
            ejemplo: { titulo: 'Demostrar (1 − cos²θ) / sen θ = sen θ', pasos: ['De sen²θ + cos²θ = 1 despejo: 1 − cos²θ = sen²θ.', 'Sustituyo: sen²θ / sen θ.', 'Simplifico: sen θ.'], resultado: 'El lado izquierdo quedó igual al derecho: queda demostrada.' },
            preguntas: [['Si sen θ = 0.6 en el primer cuadrante, ¿cuánto vale cos θ?', '√(1 − 0.36) = 0.8.'], ['¿Cuántos radianes son 90°?', 'π/2.'], ['¿En qué cuadrante el seno es positivo y el coseno negativo?', 'En el II.']],
            errores: ['Escribir sen²θ como sen(θ²).', 'Pasar términos de un lado al otro como si fuera ecuación (en una demostración se trabaja un solo lado).', 'Olvidar el signo según el cuadrante.'],
            vida: 'Los motores, las ruedas y cualquier cosa que gira se describen con el círculo unitario.',
            plan: { hrs: 7, act: 'Construir un círculo unitario grande en papel cuadriculado y leer coordenadas de 30°, 45°, 60°, 120°…; demostraciones en pareja.', ev: 'Círculo unitario rotulado y 3 identidades demostradas.' }
          },
          {
            id: 'pm4-leyes', titulo: 'Leyes de senos y de cosenos', dur: '5 clases de 50 min',
            objetivo: 'Que resuelvan triángulos que no son rectángulos eligiendo la ley adecuada.',
            explica: ['Las razones trigonométricas solo sirven en triángulos rectángulos. Para cualquier triángulo usamos dos leyes: la de senos relaciona cada lado con el seno de su ángulo opuesto; la de cosenos es un Pitágoras con corrección.', 'Regla práctica: si conoces un lado y su ángulo opuesto, usa senos. Si conoces dos lados y el ángulo entre ellos, o los tres lados, usa cosenos.'],
            pantalla: ['Ley de senos: a/sen A = b/sen B = c/sen C', 'Ley de cosenos: c² = a² + b² − 2ab cos C', 'Senos: lado y su ángulo opuesto conocidos', 'Cosenos: dos lados y el ángulo entre ellos, o tres lados', 'La suma de ángulos siempre es 180°'],
            clave: [['Triángulo oblicuángulo', 'El que no tiene ángulo recto'], ['Ángulo opuesto', 'El que está enfrente de un lado'], ['Ángulo comprendido', 'El que forman dos lados conocidos']],
            ejemplo: { titulo: 'Distancia entre dos postes', pasos: ['Desde un punto, un poste está a 8 m y otro a 6 m; el ángulo entre las líneas es 60°.', 'Uso cosenos: c² = 8² + 6² − 2·8·6·cos 60°', 'c² = 64 + 36 − 48 = 52', 'c = √52 ≈ 7.21 m'], resultado: 'Los postes están a 7.21 m.' },
            preguntas: [['Si C = 90°, ¿en qué se convierte la ley de cosenos?', 'En el teorema de Pitágoras, porque cos 90° = 0.'], ['Conozco A, B y el lado a. ¿Qué ley uso?', 'La de senos.'], ['Si A = 40° y B = 75°, ¿cuánto mide C?', '65°.']],
            errores: ['Usar sen o cos de un ángulo que no corresponde al lado.', 'Olvidar el "−2ab cos C".', 'Restar mal cuando el ángulo es obtuso (cos negativo).'],
            vida: 'La navegación, la topografía y el GPS calculan distancias con triángulos que casi nunca son rectángulos.',
            plan: { hrs: 7, act: 'Problemas de terreno: medir con cinta dos lados y un ángulo de un triángulo en el patio y calcular el tercer lado; comprobar midiendo.', ev: 'Problemario resuelto con la ley elegida y justificación.' }
          },
          {
            id: 'pm4-periodicas', titulo: 'Funciones trigonométricas y fenómenos periódicos', dur: '5 clases de 50 min',
            objetivo: 'Que interpreten amplitud y periodo en fenómenos que se repiten.',
            explica: ['Si graficamos sen θ mientras θ avanza, obtenemos una onda que se repite cada 360°. Todo lo que gira o se repite (una rueda, las mareas, la corriente de la casa) se puede describir con y = A sen(Bx).', 'A es la amplitud: cuánto sube y baja. B cambia el periodo: el tiempo de una repetición completa, que vale 360°/B (o 2π/B en radianes). La corriente de la casa en México es de 60 Hz: se repite 60 veces por segundo.'],
            pantalla: ['y = A sen(Bx)', 'Amplitud = |A|: altura máxima desde el eje', 'Periodo = 360° / B (o 2π / B)', 'Frecuencia = 1 / periodo', 'Ejemplos: rueda de la fortuna, mareas, sonido, corriente alterna'],
            clave: [['Periodo', 'Lo que tarda una repetición completa'], ['Amplitud', 'La mitad de la distancia entre el máximo y el mínimo'], ['Frecuencia', 'Repeticiones por unidad de tiempo (Hz)']],
            ejemplo: { titulo: 'La rueda de la fortuna', pasos: ['Radio 20 m, centro a 22 m del suelo, una vuelta cada 8 min.', 'Altura: h(t) = 22 − 20 cos(360° · t / 8).', 'Máximo: 22 + 20 = 42 m; mínimo: 22 − 20 = 2 m.', 'Periodo: 8 min.'], resultado: 'Amplitud 20 m, periodo 8 min.' },
            preguntas: [['¿Cuál es el periodo de y = sen(2x)?', '180°.'], ['¿Cuál es la amplitud de y = 3 cos x?', '3.'], ['Si algo se repite 60 veces por segundo, ¿cuánto dura un ciclo?', '1/60 s ≈ 16.7 ms.']],
            errores: ['Pensar que B aumenta el periodo (lo reduce).', 'Confundir amplitud con la distancia total de máximo a mínimo.', 'Mezclar grados y radianes en la misma gráfica.'],
            vida: 'Electricistas, músicos e ingenieros de sonido trabajan con ondas: la corriente alterna, las notas musicales y las señales de radio son periódicas.',
            plan: { hrs: 7, act: 'Graficar en papel o en GeoGebra y = sen x, y = 2 sen x y y = sen 2x; comparar amplitud y periodo; modelar la rueda de la fortuna.', ev: 'Gráficas comparadas con conclusiones sobre A y B.' }
          }
        ],
        banco: [
          ['vf', 'sen²θ + cos²θ = 1 para cualquier ángulo θ.', true, 'Es la identidad fundamental.'],
          ['vf', 'En el círculo unitario, el punto de un ángulo θ es (sen θ, cos θ).', false, 'Es (cos θ, sen θ): primero el coseno.'],
          ['vf', '180° equivalen a π radianes.', true, 'Media vuelta = π rad.'],
          ['vf', 'En el tercer cuadrante el seno es positivo.', false, 'En el III solo la tangente es positiva.'],
          ['vf', 'La ley de senos sirve aunque el triángulo no sea rectángulo.', true, 'Funciona en cualquier triángulo.'],
          ['vf', 'Si el ángulo C mide 90°, la ley de cosenos se vuelve el teorema de Pitágoras.', true, 'cos 90° = 0, el último término desaparece.'],
          ['vf', 'En y = A sen(Bx), un B más grande hace el periodo más largo.', false, 'El periodo es 360°/B: con B más grande, es más corto.'],
          ['vf', 'La amplitud de y = −4 sen x es 4.', true, 'Es el valor absoluto de A.'],
          ['vf', 'tan θ = cos θ / sen θ.', false, 'tan θ = sen θ / cos θ.'],
          ['vf', 'La suma de los ángulos interiores de un triángulo es 180°.', true, 'Por eso, con dos ángulos sabemos el tercero.'],
          ['om', 'Si cos θ = 0.8 y θ está en el primer cuadrante, sen θ vale:', '0.6', '0.2', '1.8', '0.64'],
          ['om', '¿Cuál de estas es una identidad trigonométrica?', '1 + tan²θ = sec²θ', 'sen θ + cos θ = 1', 'tan θ = sen θ · cos θ', 'sec θ = 1 / sen θ'],
          ['om', '¿En qué cuadrante son positivos el seno y el coseno?', 'I', 'II', 'III', 'IV'],
          ['om', 'π/3 radianes equivalen a:', '60°', '30°', '120°', '45°'],
          ['om', 'Al simplificar sen θ / tan θ se obtiene:', 'cos θ', 'sen²θ', '1', 'sec θ'],
          ['om', 'Conozco los tres lados de un triángulo y busco un ángulo. Uso:', 'Ley de cosenos', 'Ley de senos', 'Seno de la hipotenusa', 'Solo Pitágoras'],
          ['om', 'Conozco dos ángulos y un lado. Uso:', 'Ley de senos', 'Ley de cosenos', 'tan⁻¹', 'No se puede'],
          ['om', 'Si A = 50° y B = 60°, el ángulo C mide:', '70°', '110°', '90°', '80°'],
          ['om', 'La ley de cosenos para el lado c es:', 'c² = a² + b² − 2ab cos C', 'c² = a² + b² + 2ab cos C', 'c = a sen C', 'c² = a² − b²'],
          ['om', 'El periodo de y = cos(4x) es:', '90°', '1440°', '4°', '360°'],
          ['om', 'La gráfica de y = 2 sen x alcanza como máximo:', '2', '1', '360', '0.5'],
          ['om', 'La corriente alterna en México tiene una frecuencia de 60 Hz. Su periodo es:', '1/60 s', '60 s', '6 s', '1/6 s'],
          ['om', '¿Cuál de estos fenómenos NO es periódico?', 'El crecimiento de tu estatura', 'Las mareas', 'El giro de un ventilador', 'Las estaciones del año'],
          ['om', 'Para demostrar una identidad conviene:', 'Transformar un solo lado hasta igualarlo al otro', 'Pasar términos de un lado al otro', 'Sustituir un solo ángulo y ver si se cumple', 'Elevar ambos lados al cuadrado'],
          ['om', 'Si sen θ = 1, θ vale:', '90°', '0°', '45°', '180°'],
          ['om', 'Una onda tarda 0.5 s en repetirse. Su frecuencia es:', '2 Hz', '0.5 Hz', '5 Hz', '50 Hz'],
          ['om', 'En un triángulo, a = 10 y A = 30°. Por la ley de senos, a/sen A vale:', '20', '5', '10', '0.05'],
          ['om', '2π radianes son:', 'Una vuelta completa', 'Media vuelta', 'Un cuarto de vuelta', 'Dos vueltas'],
          ['ab', 'Demuestra que tan θ · cos θ = sen θ.', 'tan θ · cos θ = (sen θ / cos θ) · cos θ = sen θ.'],
          ['ab', 'Demuestra que (sen θ + cos θ)² = 1 + 2 sen θ cos θ.', 'Desarrollo: sen²θ + 2 sen θ cos θ + cos²θ = (sen²θ + cos²θ) + 2 sen θ cos θ = 1 + 2 sen θ cos θ.'],
          ['ab', 'Explica cuándo usarías la ley de senos y cuándo la de cosenos.', 'Senos: cuando conozco un lado y su ángulo opuesto. Cosenos: con dos lados y el ángulo entre ellos, o con los tres lados.'],
          ['ab', 'Describe un fenómeno periódico de tu vida diaria e indica qué serían la amplitud y el periodo.', 'Respuesta libre; por ejemplo, un columpio: amplitud = qué tan alto sube; periodo = lo que tarda en ir y volver.'],
          ['ab', 'Dibuja y = sen x y y = sen 2x de 0° a 360° y explica la diferencia.', 'Las dos suben hasta 1; sen 2x hace dos ciclos en 360° (periodo 180°) y sen x hace uno.'],
          ['ab', '¿Por qué el punto del círculo unitario es (cos θ, sen θ)?', 'Porque la hipotenusa es el radio 1: el cateto horizontal es cos θ · 1 y el vertical es sen θ · 1.']
        ],
        gen: ['pm-rad', 'pm-senos', 'pm-cosenos', 'pm-periodo', 'pm-senos', 'pm-cosenos']
      },
      {
        n: 3, t: 'Geometría analítica: la recta y la circunferencia',
        props: ['Representa puntos y segmentos en el plano cartesiano y calcula distancias, puntos medios y pendientes.', 'Obtiene y analiza la ecuación de la recta en sus distintas formas.', 'Obtiene y analiza la ecuación de la circunferencia.'],
        temas: [
          {
            id: 'pm4-distancia', titulo: 'Distancia, punto medio y pendiente', dur: '5 clases de 50 min',
            objetivo: 'Que calculen distancia, punto medio y pendiente entre dos puntos del plano.',
            explica: ['La geometría analítica junta el álgebra con el dibujo: cada punto tiene coordenadas (x, y) y con ellas calculamos medidas sin regla. La fórmula de distancia es Pitágoras: la diferencia en x y la diferencia en y son los catetos.', 'La pendiente dice qué tan inclinada está una recta: cuánto sube (o baja) por cada unidad que avanza. Si es positiva, sube; si es negativa, baja; si es 0, es horizontal, y si la recta es vertical no está definida.'],
            pantalla: ['Distancia: d = √((x₂ − x₁)² + (y₂ − y₁)²)', 'Punto medio: M = ((x₁ + x₂)/2, (y₁ + y₂)/2)', 'Pendiente: m = (y₂ − y₁)/(x₂ − x₁)', 'm > 0 sube · m < 0 baja · m = 0 horizontal', 'Ángulo de inclinación: tan θ = m'],
            clave: [['Coordenadas', 'Par (x, y) que ubica un punto'], ['Pendiente', 'Cambio en y entre cambio en x'], ['Punto medio', 'El que divide el segmento en dos partes iguales']],
            ejemplo: { titulo: 'A(1, 2) y B(7, 10)', pasos: ['d = √(6² + 8²) = √100 = 10', 'M = (8/2, 12/2) = (4, 6)', 'm = 8/6 = 4/3', 'θ = tan⁻¹(4/3) ≈ 53.1°'], resultado: 'Distancia 10, punto medio (4, 6), pendiente 4/3.' },
            preguntas: [['¿Cuál es la pendiente de una recta horizontal?', '0.'], ['¿Cuál es el punto medio entre (0, 0) y (6, 4)?', '(3, 2).'], ['¿Qué teorema hay detrás de la fórmula de distancia?', 'El teorema de Pitágoras.']],
            errores: ['Restar las coordenadas en distinto orden arriba y abajo de la pendiente.', 'Olvidar elevar al cuadrado los números negativos con paréntesis.', 'Confundir el punto medio con la distancia.'],
            vida: 'Los mapas digitales y los videojuegos calculan distancias y direcciones con estas fórmulas todo el tiempo.',
            plan: { hrs: 7, act: 'Mapa de la escuela en plano cartesiano: ubicar salones, calcular distancias reales con la escala y pendientes de rampas.', ev: 'Mapa con 5 distancias y 2 pendientes calculadas.' }
          },
          {
            id: 'pm4-recta', titulo: 'La ecuación de la recta', dur: '5 clases de 50 min',
            objetivo: 'Que obtengan y transformen la ecuación de una recta y reconozcan rectas paralelas y perpendiculares.',
            explica: ['Una recta queda determinada por un punto y su pendiente, o por dos puntos. La forma punto-pendiente sale directo de la definición de pendiente; al despejar y obtenemos la forma pendiente-ordenada, donde b es el punto en que la recta cruza el eje y.', 'Las rectas paralelas tienen la misma pendiente. Las perpendiculares tienen pendientes recíprocas y de signo contrario: m₁ · m₂ = −1.'],
            pantalla: ['Punto-pendiente: y − y₁ = m(x − x₁)', 'Pendiente-ordenada: y = mx + b', 'General: Ax + By + C = 0', 'Paralelas: m₁ = m₂', 'Perpendiculares: m₁ · m₂ = −1'],
            clave: [['Ordenada al origen (b)', 'Donde la recta corta al eje y'], ['Forma general', 'Todo de un lado e igualado a 0'], ['Recíproco', 'Voltear la fracción: 2/3 → 3/2']],
            ejemplo: { titulo: 'Recta por (2, 3) con m = 4', pasos: ['y − 3 = 4(x − 2)', 'y − 3 = 4x − 8', 'y = 4x − 5', 'Forma general: 4x − y − 5 = 0'], resultado: 'Corta al eje y en (0, −5). Una perpendicular tendría m = −1/4.' },
            preguntas: [['¿Cuál es la pendiente de y = −2x + 7?', '−2.'], ['Si una recta tiene m = 3, ¿qué pendiente tiene su perpendicular?', '−1/3.'], ['¿En qué punto corta y = 5x − 1 al eje y?', 'En (0, −1).']],
            errores: ['No distribuir el signo al quitar el paréntesis.', 'Pensar que perpendicular es solo cambiar el signo (también se voltea).', 'Leer b de la forma general sin despejar y.'],
            vida: 'Las tarifas de taxi, las rampas y el costo por pieza en una fábrica se modelan con rectas: costo fijo (b) más costo por unidad (m).',
            plan: { hrs: 7, act: 'Problemas de costo (taxi, recibo de luz, renta de equipo) modelados con y = mx + b y graficados; rectas paralelas y perpendiculares en papel cuadriculado.', ev: 'Problemario con gráficas y ecuaciones en tres formas.' }
          },
          {
            id: 'pm4-circunferencia', titulo: 'La ecuación de la circunferencia', dur: '4 clases de 50 min',
            objetivo: 'Que escriban la ecuación de una circunferencia y obtengan su centro y su radio.',
            explica: ['Una circunferencia son todos los puntos a la misma distancia (radio) de un centro. Si usamos la fórmula de distancia entre un punto (x, y) y el centro (h, k), obtenemos la forma ordinaria (x − h)² + (y − k)² = r².', 'Al desarrollar los binomios aparece la forma general x² + y² + Dx + Ey + F = 0. Para regresar se completan cuadrados, o se usan h = −D/2, k = −E/2 y r = √(h² + k² − F).'],
            pantalla: ['Ordinaria: (x − h)² + (y − k)² = r²', 'Centro C(h, k), radio r', 'General: x² + y² + Dx + Ey + F = 0', 'h = −D/2, k = −E/2, r = √(h² + k² − F)', 'Centro en el origen: x² + y² = r²'],
            clave: [['Lugar geométrico', 'Conjunto de puntos que cumplen una condición'], ['Completar cuadrados', 'Sumar lo necesario para formar un binomio al cuadrado'], ['Forma ordinaria', 'Muestra el centro y el radio a la vista']],
            ejemplo: { titulo: 'x² + y² − 6x + 4y − 12 = 0', pasos: ['h = −(−6)/2 = 3, k = −(4)/2 = −2', 'r = √(3² + (−2)² − (−12)) = √25 = 5', 'Ordinaria: (x − 3)² + (y + 2)² = 25'], resultado: 'Centro (3, −2), radio 5.' },
            preguntas: [['¿Centro y radio de (x − 1)² + (y + 4)² = 9?', 'C(1, −4), r = 3.'], ['¿Ecuación de la circunferencia con centro en el origen y radio 5?', 'x² + y² = 25.'], ['¿Qué pasa si h² + k² − F sale negativo?', 'No hay circunferencia real.']],
            errores: ['Tomar el signo del centro tal como aparece en el paréntesis: (x − 3) da h = 3, no −3.', 'Dar r² como si fuera r.', 'Olvidar que los coeficientes de x² y y² deben ser 1.'],
            vida: 'La cobertura de una antena, el alcance de una alarma o el área de riego de un aspersor son circunferencias con centro en el aparato.',
            plan: { hrs: 7, act: 'Mapa de cobertura: cada equipo ubica una antena o un aspersor en el plano, escribe su ecuación y decide qué puntos quedan dentro.', ev: 'Ecuaciones en forma ordinaria y general con gráfica.' }
          }
        ],
        banco: [
          ['vf', 'La fórmula de la distancia entre dos puntos sale del teorema de Pitágoras.', true, 'Las diferencias en x y en y son los catetos.'],
          ['vf', 'Una recta vertical tiene pendiente 0.', false, 'La horizontal tiene m = 0; la vertical no tiene pendiente definida.'],
          ['vf', 'Dos rectas paralelas tienen la misma pendiente.', true, 'Por eso nunca se cruzan.'],
          ['vf', 'Si m₁ = 2, la perpendicular tiene m₂ = −2.', false, 'Es −1/2: recíproco y signo contrario.'],
          ['vf', 'En y = mx + b, b es donde la recta corta el eje y.', true, 'Es la ordenada al origen.'],
          ['vf', 'La circunferencia (x − 2)² + (y + 1)² = 16 tiene radio 16.', false, 'r² = 16, así que r = 4.'],
          ['vf', 'El punto medio entre (2, 4) y (6, 8) es (4, 6).', true, '((2 + 6)/2, (4 + 8)/2).'],
          ['vf', 'x² + y² = 49 tiene su centro en el origen.', true, 'h = 0 y k = 0; radio 7.'],
          ['vf', 'Una pendiente negativa indica que la recta sube de izquierda a derecha.', false, 'Con pendiente negativa la recta baja.'],
          ['vf', 'La forma general de la recta es Ax + By + C = 0.', true, 'Todos los términos igualados a cero.'],
          ['om', 'La pendiente de y = 3x − 8 es:', '3', '−8', '8', '1/3'],
          ['om', 'La ordenada al origen de y = −x + 5 es:', '5', '−1', '1', '−5'],
          ['om', 'Una recta perpendicular a y = 2x + 1 tiene pendiente:', '−1/2', '2', '−2', '1/2'],
          ['om', 'Una recta paralela a y = −3x + 4 es:', 'y = −3x − 2', 'y = 3x + 4', 'y = x/3 + 4', 'y = −x/3'],
          ['om', 'La distancia entre (0, 0) y (5, 12) es:', '13', '17', '7', '169'],
          ['om', 'La distancia entre (−2, 1) y (1, 5) es:', '5', '7', '25', '√7'],
          ['om', '¿Cuál es el centro de (x + 3)² + (y − 2)² = 10?', '(−3, 2)', '(3, −2)', '(3, 2)', '(−3, −2)'],
          ['om', 'El radio de x² + y² = 36 es:', '6', '36', '18', '12'],
          ['om', 'La recta que pasa por (0, 4) con pendiente 2 es:', 'y = 2x + 4', 'y = 4x + 2', 'y = 2x − 4', 'y = −2x + 4'],
          ['om', 'Si una recta tiene pendiente 1, su ángulo de inclinación es:', '45°', '90°', '0°', '60°'],
          ['om', 'La forma general de y = 2x − 3 es:', '2x − y − 3 = 0', '2x + y − 3 = 0', 'x − 2y − 3 = 0', '2x − y + 3 = 0'],
          ['om', 'La ecuación de la circunferencia con centro (1, 1) y radio 2 es:', '(x − 1)² + (y − 1)² = 4', '(x + 1)² + (y + 1)² = 4', '(x − 1)² + (y − 1)² = 2', 'x² + y² = 4'],
          ['om', 'En x² + y² − 10x = 0, el centro es:', '(5, 0)', '(−5, 0)', '(10, 0)', '(0, 5)'],
          ['om', 'Una recta corta el eje y en −2 y tiene pendiente −1. Su ecuación es:', 'y = −x − 2', 'y = −2x − 1', 'y = x − 2', 'y = −x + 2'],
          ['om', 'Un taxi cobra $40 de banderazo y $9 por km. ¿Qué ecuación da el costo y para x km?', 'y = 9x + 40', 'y = 40x + 9', 'y = 49x', 'y = 9x − 40'],
          ['om', 'Si el punto medio de AB es (3, 3) y A = (1, 0), entonces B es:', '(5, 6)', '(2, 3)', '(4, 3)', '(2, 1.5)'],
          ['om', 'La pendiente de la recta que pasa por (1, 1) y (3, 5) es:', '2', '1/2', '4', '−2'],
          ['om', '¿Qué punto está DENTRO de la circunferencia x² + y² = 25?', '(3, 2)', '(4, 4)', '(6, 0)', '(5, 5)'],
          ['ab', 'Explica cómo sabes si dos rectas son perpendiculares a partir de sus ecuaciones.', 'Despejo y para leer las pendientes; si su producto es −1, son perpendiculares.'],
          ['ab', 'Un aspersor está en (2, 3) y riega hasta 4 m. Escribe la ecuación del borde del área regada y di si una planta en (5, 5) recibe agua.', '(x − 2)² + (y − 3)² = 16; (5 − 2)² + (5 − 3)² = 13 < 16, así que sí recibe agua.'],
          ['ab', 'Convierte y − 1 = −2(x + 3) a la forma pendiente-ordenada y a la forma general.', 'y = −2x − 5; 2x + y + 5 = 0.'],
          ['ab', 'Completa cuadrados en x² + y² + 2x − 8y + 8 = 0 para encontrar centro y radio.', '(x + 1)² + (y − 4)² = 9; centro (−1, 4) y radio 3.'],
          ['ab', 'Una empresa renta una máquina en $500 más $120 por hora. Escribe la ecuación del costo y explica qué significan m y b.', 'y = 120x + 500; m = costo por hora, b = costo fijo.'],
          ['ab', '¿Por qué la ecuación de la circunferencia se obtiene con la fórmula de distancia?', 'Porque cada punto (x, y) de la circunferencia está a la distancia r del centro: √((x − h)² + (y − k)²) = r; al elevar al cuadrado sale la ecuación.']
        ],
        gen: ['pm-dist', 'pm-medio', 'pm-pend', 'pm-recta', 'pm-circ', 'pm-dist']
      }
    ]
  };
})(window.E);
