# Hospital Lumina 2027 · Documento maestro de diseño

**Expedientes cruzados** es la temporada de la brigada de IV medio en Hospital Lumina. El equipo investiga el Informe 07 mientras forma lazos con Lara y Simón, enfrenta acuerdos que se tomaron a su nombre y decide cómo defender su trabajo ante el Congreso. La experiencia se desarrolla de marzo a agosto y se organiza en 20 semanas troncales y cuatro de reserva.

| Documento | Qué resuelve |
| --- | --- |
| [Biblia narrativa y guiones](narrativa.md) | Misterio del Informe 07, amistad, traiciones, la noche del temporal y 24 episodios con cuatro cierres. |
| [Forja y dirección de arte](forja-y-arte.md) | Flujo de entrada, seis fichas de avatar, referencias visuales y reglas de producción. |
| [Sistema RPG](sistema-rpg.md) | Progresión, habilidades, ventajas y ayudas. |
| [Árbol de decisiones](arbol-decisiones.md) | Ocho nodos, condiciones para abrir ramas y consecuencias que vuelven en otros episodios. |
| [Cinemáticas y arte](cinematicas.md) | Doce secuencias, planchas de pixel art y un recorrido visual que permite probar un punto de decisión. |
| [Inventario de assets](inventario-assets.csv) | Piezas por producir o adaptar, cantidades, nombres, prioridad, hito y criterio de entrega. |
| [Plan de producción](produccion.md) | Arquitectura, datos, orden de trabajo, dependencias, versiones y pruebas de aula. |
| [Ruta semanal](../ruta-semanal.md) | Objetivos, contenidos, fechas, bloques y evidencias por semana. |
| [Plan de campaña](../README.md) | Evaluaciones, calendario, requisitos pedagógicos y apoyo desde septiembre. |

## Experiencia que queremos conseguir

Cada estudiante crea su credencial y encuentra su puesto en una brigada de investigación. El hospital ofrece una explicación inicial de cada caso. A lo largo de la guardia aparece un dato que la vuelve insuficiente o permite sostenerla con más precisión. El jugador toma decisiones, registra qué cambió y ve cómo su trabajo se incorpora al archivo común de la historia.

| Pilar | Cómo se refleja en el juego |
| --- | --- |
| **Explicar el mecanismo** | Cada expediente exige relacionar un dato con lo que podría estar ocurriendo en el organismo. |
| **Revisar con evidencia** | Una pista cambia la fuerza de la primera hipótesis. El cuaderno conserva la revisión para poder explicarla. |
| **Trabajar en brigada** | Coordinación, análisis de datos, revisión de fuentes y comunicación rotan en aula. Cada estudiante registra su evidencia individual cuando corresponde. |
| **Retomar con facilidad** | El inicio muestra dónde quedó el estudiante. Las recapitulaciones y las fichas imprimibles permiten entrar después de una ausencia o con menos tiempo. |

La campaña empieza con decisiones guiadas y llega a una defensa abierta. Los gráficos, tablas, relatos y documentos llevan la dificultad. El control del ritmo queda en manos del docente durante la clase.

## Recorrido jugable

```mermaid
flowchart TD
  Forja["Forja y credencial"] --> Mapa["Mapa del hospital"]
  Mapa --> Caso["Expediente activo"]
  Mapa --> Cuaderno["Cuaderno y glosario"]
  Caso --> Giro["Hipótesis y nueva evidencia"]
  Giro --> Salida["Decisión y registro"]
  Salida --> Cuaderno
  Salida --> Mapa
  Mapa --> Congreso["Congreso Clínico"]
```

| Área | Qué abre y cuándo |
| --- | --- |
| Recepción | Forja, credencial, tutorial breve y acceso al caso activo. |
| Consultas | Fichas de contexto, entrevistas, observaciones y seguimientos como Rosa y Mateo. |
| Laboratorio | Interpretación de resultados simulados, gráficos y modelos. |
| Territorio y vigilancia | Comparación entre poblaciones, ambiente y decisiones de prevención. |
| Sala de tecnología | Comparación de informes y tecnologías según la pregunta de investigación. |
| Auditorio | Avances de investigación, ensayos y presentación del Congreso. |
| Cuaderno | Hipótesis inicial y revisada, hallazgos, glosario, síntesis disponibles y exportación de evidencias. |

El mapa conecta las seis áreas físicas. El cuaderno se puede abrir desde cada una. Las áreas se visitan mediante botones con nombre y descripción. El inicio incluye un acceso directo al expediente activo. El arte del mapa puede cambiar con el capítulo y las mismas acciones deben poder hacerse desde la lista de áreas.

## Cómo se juega un expediente

1. **Recibir el episodio.** La brigada conoce el propósito, el contexto y la evidencia que deberá entregar. Inicio narrativo de 20 a 45 segundos con opción de pasar al resumen.
2. **Proponer una hipótesis.** El equipo elige o escribe una explicación inicial, indica un dato que la respalda y registra qué le falta saber.
3. **Contrastar.** El caso presenta una tabla, entrevista, resultado simulado o registro comparativo. El equipo busca una relación y considera una alternativa.
4. **Revisar y comunicar.** El estudiante deja una justificación breve con dato, mecanismo y límite. La retroalimentación señala qué observar y permite ajustar la respuesta.
5. **Cerrar y guardar.** La pantalla de salida conserva el producto del caso, habilita la síntesis en el cuaderno y muestra qué queda por hacer.

Una guardia completa corresponde al bloque de caso de 90 minutos. Una distribución de referencia es 10 min de entrada, 15 min de hipótesis, 30 min de contraste, 20 min de discusión y 15 min de registro. La semana integra 90 minutos de teoría y 90 minutos de bloque flexible. Una guardia abreviada usa una pregunta, un dato central y una evidencia de salida. Con un solo bloque disponible, el docente puede introducir el mecanismo junto al expediente.

| Mecánica reutilizable | Cuándo se justifica |
| --- | --- |
| Ordenar una cronología | Reconstruir intervalos, comparar tiempos de observación y detectar un dato fuera de contexto. |
| Comparar evidencias | Leer curvas, tablas o registros, elegir un indicador y explicar su alcance. |
| Construir un mecanismo | Relacionar un dato con una cadena biológica, como estímulo, regulación y respuesta. |
| Defender una decisión | Explicar una alternativa, una prioridad comunitaria o la utilidad de una tecnología ante el comité. |

Todas las mecánicas admiten una versión con botones, listas o respuesta escrita. Cada una usa la misma evidencia que su alternativa impresa.

## Progreso, decisiones y retroalimentación

La credencial muestra el capítulo y los expedientes cerrados. Cada expediente indica **próximamente**, **disponible**, **en curso** o **evidencia lista**. Al volver, se recupera el último punto guardado. Una ausencia puede resolverse leyendo la recapitulación y haciendo la evidencia correspondiente. El cierre de un episodio anterior también se puede recuperar cuando el docente lo habilite.

La historia reúne cuatro hallazgos en el archivo de la brigada. En la forja se elige un primer rango de habilidad. Cerrar guardias troncales abre mejoras en cuatro hitos. Cada guardia formativa incluye dos ayudas para ordenar pistas, ensayar preguntas o activar una ventaja. Las ocho decisiones de temporada cambian apoyos, autorías, compañía y el desenlace. Las rutas presentan la evidencia central y reúnen los mismos productos evaluados. [Sistema RPG](sistema-rpg.md) · [Árbol de decisiones](arbol-decisiones.md)

Las insignias destacan **dato pertinente**, **mecanismo explicado**, **hipótesis revisada** y **comunicación clara**. La guardia de Escudo Roto aporta una simulación de mayor tensión. El trabajo evaluado se reúne en pruebas, fichas acumulativas, bitácora y Congreso según la pauta docente. [Evaluaciones de la campaña](../README.md#evaluaciones-y-cierre)

## Primer recorrido para probar en aula

| Paso | Experiencia observable al terminar el piloto |
| --- | --- |
| 1 · Recibir credencial | Elegir entre los seis avatares, elegir alias y color, escoger una habilidad y ver la credencial en pantalla. |
| 2 · Entrar a Lumina | Encontrar el mapa, entender la tarea y abrir la guardia de ingreso. |
| 3 · Resolver el primer caso de Rosa | Formular una explicación de su cansancio, comparar datos de sus rutinas y registrar una observación que ayude a distinguir hipótesis. |
| 4 · Guardar la evidencia | Cerrar el navegador, volver al punto guardado y recuperar la evidencia para compartirla. |
| 5 · Ajustar una semana | Probar el caso en formato breve y confirmar que el docente puede cambiar su bloque flexible. |

El primer recorrido enlaza **forja → mapa → S01 → Rosa S02 → cuaderno**. Sirve para probar el hospital como conjunto antes de producir más retratos de pacientes, escenarios y formatos interactivos. El diseño está documentado para construir ese recorrido en la primera entrega jugable. [Hitos y criterios de aceptación](produccion.md#hitos-de-producción)

## Material que podemos aprovechar

| Material revisado | Aplicación en 2027 |
| --- | --- |
| [Escudo Roto V3.3](../../index.html) | Simulación existente de Camila, Valentina, Don Raúl, Bruno y Paciente X para S13. Su tablero, glosario y registro de decisiones sirven como referencia visual y funcional. |
| Prototipo de Rosa M. | Referencia para presentación del expediente. Se adapta su secuencia al caso de metabolismo y al producto C1. El control de glicemia se trabaja en S05. |
| Prototipo de Mateo R. | Referencia para monitor, cierre del caso y transición al informe. En S03 se usa un caso nuevo sobre sueño y regulación con su propia evidencia. |
| [Planificador docente](../plan-docente.html) | Agenda existente de marzo a agosto con 24 ventanas, ajustes por curso, intercambio de episodios y respaldo. |
| [Casos y evaluaciones planificados](../ruta-semanal.md) | Guía para escribir el contenido y verificar que cada producto corresponda a su bloque y objetivos. |

La producción de los seis avatares y de la interfaz estudiantil aparece en el plan de trabajo. El inventario distingue materiales revisados, adaptaciones y piezas por producir.

