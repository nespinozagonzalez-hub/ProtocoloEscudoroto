# Plan de producción · Hospital Lumina 2027

El trabajo se organiza por entregas que se pueden probar en clase. La primera une forja, mapa, guardia de ingreso, primer caso de Rosa y cuaderno. A partir de ahí se producen los capítulos en el orden en que se usarán de marzo a agosto. [Ruta semanal y fechas](../ruta-semanal.md)

## Hitos de producción

| Hito | Ventana propuesta | Entrega | Se considera listo cuando |
| --- | --- | --- | --- |
| **Base** | Primera semana de producción | Acuerdo de diseño, hoja de estilo, estructura del juego y ficha modelo. | El equipo toma una ficha, encuentra su capítulo, entiende qué hay que producir y sabe dónde guardar cada recurso. |
| **Corte jugable** | Dos a tres semanas de trabajo tras la base | Seis retratos, forja, recepción, mapa, Vega, Rosa, S01 y S02, cuaderno y respaldo. | Se completa el recorrido desde un perfil nuevo y se retoma desde el último registro. La evidencia se extrae y también existe en formato imprimible. |
| **Capítulo 1** | Listo antes de las clases de marzo | S01–S08, fichas C1–C3, caso de Mateo, casos ambientales y formato de Prueba I. | Se han probado las guardias de ingreso, Rosa y un caso ambiental. S04 admite recuperación y el curso puede volver a su expediente activo. |
| **Capítulo 2** | Listo antes de S09, a fines de abril | S09–S14, Violeta, casos de salud pública, ficha C4, Escudo Roto y bitácora. | El enlace a la guardia funciona y el estudiante puede regresar al cuaderno, registrar su evidencia y acceder a la alternativa de aula. |
| **Capítulo 3** | Listo antes de S15, a comienzos de junio | S15–S19, casos de genética, ficha F1, rúbrica y recapitulación de invierno. | Los equipos pueden formular su pregunta y volver a ella en julio. S19 tiene versión de un bloque. |
| **Capítulo 4** | Listo antes de S20, a fines de julio | S20–S22, comparaciones de tecnologías, C5–C6, F2, F3, Prueba II y preparación del Congreso. | El alumnado accede a criterios, fuentes y borrador desde su expediente, y el docente puede ajustar cada bloque por curso. |
| **Cierre de agosto** | Listo antes del 16 de agosto | S23–S24, defensas, retrospectiva y exportación del portafolio. | Los equipos encuentran criterios de defensa, completan el cierre y pueden recuperar su reflexión y sus evidencias. |

Las ventanas son propuestas de producción. La preparación de los capítulos puede solaparse con la prueba del primero. El trabajo de audio y las expresiones adicionales de personajes se incorporan después de comprobar el recorrido y la carga de la interfaz. La fecha de cierre interno la confirma el colegio.

## Orden de trabajo y dependencias

| Orden | Tarea | Depende de | Entregable verificable |
| --- | --- | --- | --- |
| 1 | Cerrar mapa, arquitectura y ejemplo de ficha | Documento maestro | Una lista de áreas, un expediente de muestra y una convención de archivos. |
| 2 | Aprobar hoja de estilo y un retrato de muestra | Mapa y referencias de arte | Tarjeta, uniforme, paleta, fragmento de recepción y encuadre común. |
| 3 | Producir la tanda de seis avatares y los recursos del primer recorrido | Hoja de estilo | Seis maestros y exportaciones, Vega, Rosa, emblema, mapa y dos escenarios. |
| 4 | Escribir y validar S01 y S02 | Ficha modelo y ruta semanal | Guiones, datos ficticios, pistas, retroalimentación, evidencia C1 y formatos completos y breves. |
| 5 | Implementar forja, pantalla inicial y expediente | Mapa, retratos y datos de S01 | Perfil editable con una habilidad inicial, apertura de episodio y primer registro del cuaderno. |
| 6 | Construir comparación de datos y guardado | Flujo de expediente y S02 | Una hipótesis que se conserva, un giro y una evidencia recuperable tras recargar. |
| 7 | Probar el primer recorrido con dos sesiones y una recuperación | Forja y S01–S02 integrados | Resultados de pruebas, incidencias priorizadas y versión estable. |
| 8 | Completar el primer capítulo y armar los siguientes por tandas | Recorrido estable y ficha revisada | Casos, actividades flexibles y pautas entregados por capítulo. |
| 9 | Integrar Escudo Roto, avances de investigación y Congreso en sus hitos | Capítulos y pautas validados | Guardias, puentes del cuaderno, plantillas de investigación y cierre del portafolio. |

La escritura de las dos primeras semanas puede avanzar junto a la tanda de arte. La ruta que determina la primera publicación pasa por el expediente piloto, la forja, el guardado, la prueba en tablet y el ajuste de aula.

### Revisión por rol

| Rol de producción | Responsabilidad |
| --- | --- |
| Docente responsable | Valida los mecanismos biológicos, el uso de las horas, la pertinencia de los datos, las pautas y la publicación para cada curso. |
| Diseño narrativo y actividades | Escribe escenas, alternativas plausibles, revelaciones, retroalimentación y versiones breves. |
| Arte e interfaz | Produce retratos, escenarios, mapa y señalética y verifica coherencia entre pantallas. |
| Desarrollo y pruebas | Integra episodios, guardado, estados, impresión, agenda y comprobaciones de funcionamiento. |

Una persona puede cubrir varios roles. Cada expediente tiene una revisión pedagógica y una prueba de uso antes de marcarse como listo.

## Estructura propuesta en GitHub

| Ruta | Contenido |
| --- | --- |
| `index.html` | Simulación existente de Escudo Roto V3.3, accesible desde su ubicación actual. |
| `campana-2027/README.md`, `ruta-semanal.md` y `plan-docente.html` | Plan curricular, agenda semanal y herramienta docente existente. |
| `campana-2027/diseno/` | Documento maestro, biblia narrativa, forja, inventario, plan de producción y arte maestro. |
| `campana-2027/juego/index.html` | Entrada de la futura campaña estudiantil. |
| `campana-2027/juego/css/` y `js/` | Interfaz, impresión, perfiles, navegación, actividades y cuaderno. |
| `campana-2027/juego/datos/` | Episodios, secuencias, anexos de datos ficticios, glosario y configuración por curso. |
| `campana-2027/juego/recursos/` | Exportaciones web de arte y audio y registro de origen de cada recurso. |
| `campana-2027/evaluaciones/` | Pautas de evidencia, plantillas de avances y criterios del Congreso. |

La campaña se propone como sitio estático HTML, CSS y JavaScript con rutas relativas. Los medios que aparecen en la campaña se guardan con el proyecto. Las fuentes bibliográficas pueden enlazarse desde el curso. El repositorio es público. Los casos usan datos ficticios y los respaldos personales quedan en el navegador o en manos del estudiante. Las calificaciones y las pautas que se usan durante una evaluación se gestionan por el canal escolar.

### Identidad y guardado

El identificador del episodio corresponde a su nombre de producción, por ejemplo `rosa-energia`. La fecha de aula se asigna aparte. Cada alumno tiene un identificador local, alias, curso, retrato, color, expediente activo y registros del cuaderno. El respaldo JSON lleva una versión y conserva los mismos identificadores. La evidencia para el profesor se puede exportar en un formato legible aparte del respaldo.

Se guarda tras confirmar la forja, una ayuda, un acuerdo de la temporada o una evidencia. Al retomar, se recupera el contador de ayudas por episodio y se cargan las decisiones con el código de escena. Los rangos se calculan desde las guardias troncales cerradas, con un máximo de una marca por expediente. Un ajuste de agenda cambia la navegación y el siguiente paso del curso. [Criterios del sistema RPG](sistema-rpg.md)

### Publicación docente por curso

El **planificador actual** permite organizar semanas y generar avisos. El desarrollo de la campaña añade una salida para publicar la programación de IV A e IV B. La propuesta usa un archivo de configuración por curso en `campana-2027/juego/datos/publicacion/`.

```json
{
  "version": 1,
  "curso": "IV A",
  "episodioActivo": "rosa-energia",
  "episodiosDisponibles": ["ingreso", "rosa-energia"],
  "modalidad": "completa"
}
```

1. El docente ordena la agenda, selecciona el episodio y elige modalidad completa, breve o recuperación.
2. El planificador genera la configuración. La revisión comprueba que el episodio y sus recursos existan antes de actualizar el archivo del curso en GitHub.
3. La vista estudiantil del curso abre esa programación y mantiene visible el cuaderno y las evidencias ya guardadas. Una actualización debe poder revertirse restaurando la configuración anterior.
4. Un aviso breve o una ficha imprimible permite usar la misma actividad en aula mientras se publica un cambio o se recupera conectividad.

En un sitio público, la publicación por curso organiza qué se muestra en la interfaz. La agenda independiente del identificador de episodio permite intercambiar semanas sin duplicar el caso ni borrar lo trabajado.

## Plantilla de expediente

| Campo | Qué se entrega |
| --- | --- |
| Identidad | Código de episodio, capítulo, área, título y OA. La agenda asocia el expediente a una semana. |
| Teoría | Propósito de aprendizaje, modelo o ejemplo resuelto y referencia de consulta. |
| Contexto | Escena de apertura, qué observa el personaje, qué ocurre en medio del caso y qué deja planteado el cierre. |
| Hipótesis y evidencias | Dos explicaciones plausibles cuando corresponda, datos iniciales, nueva evidencia, preguntas de contraste y un límite. |
| Retroalimentación | Comentario por alternativa, explicación biológica y síntesis accesible después del caso. Las decisiones de temporada incluyen la escena posterior que cambia y el diálogo para quien no tenga una elección guardada. |
| Evaluación | Evidencia observable, rúbrica o criterios, modalidad individual o grupal y fecha en la ruta semanal. |
| Presentación | Recursos usados, textos alternativos y vista imprimible. |
| Modalidades | Tiempo completo y formato breve con una pregunta, dato central y evidencia equivalente. |

Las actividades se reutilizan por tipo. El contenido de cada episodio aporta sus datos, textos y pauta. Escudo Roto se integra inicialmente desde su página por un acceso claro en S13. El cuaderno de la campaña incluye la plantilla de bitácora y un regreso visible al expediente.

## Pruebas antes de entregar cada capítulo

| Comprobación | Criterio de aceptación |
| --- | --- |
| **Primer ingreso** | Los seis retratos se distinguen. El estudiante completa su credencial y encuentra la primera guardia sin ayuda. |
| **Uso compartido** | Dos perfiles con el mismo alias mantienen registros separados. Cambiar retrato o color conserva la evidencia. |
| **Guardado y retorno** | Recargar durante el caso conserva el último punto registrado. Se exporta un respaldo y se restaura en otro perfil de prueba. |
| **Datos científicos** | Un docente revisa coherencia, unidades, escalas, hipótesis plausibles y correspondencia entre dato, mecanismo y pauta. |
| **Control por curso** | IV A e IV B pueden tener episodios distintos. Mover una semana conserva las evidencias e informa qué actividad queda activa. |
| **Continuidad de la historia** | S13 compara la nota con el acuerdo de S06. S14 muestra el costo del pacto de S10. S16 conserva el fallecimiento antes de identificar a Lara y registra la compañía elegida. S19 y S21 guardan acuerdos distintos. S23 y S24 muestran cómo vuelven esas decisiones. |
| **Árbol y reparación** | La atribución y el aval pueden abrir la omisión compartida de S14. Exponer la filiación cierra la reserva en S21. Rectificar en S22 cierra el cuarto desenlace y conserva los efectos anteriores. [Árbol y pruebas](arbol-decisiones.md) |
| **Progresión y ayudas** | Con tres marcas se puede elegir una mejora. Cancelar ayudas conserva el uso. Reabrir la guardia mantiene el contador. Recuperar un expediente entrega una sola marca. |
| **Accesibilidad** | Navegación completa con teclado y con toque, foco visible, texto ampliable, controles con nombre y transcripciones en secuencias. |
| **Rendimiento** | Cargar sólo los recursos del inicio y del episodio abierto. Meta de hasta 1,5 MB en recursos iniciales, a revisar en tablets del colegio. |
| **Versión breve y aula** | Resolver un caso con un bloque y con ficha impresa. La pauta permite evaluar la misma evidencia de salida. |
| **Flujo de simulador** | Abrir Escudo Roto, regresar al expediente y recuperar las decisiones necesarias para la bitácora. |
| **Cierre** | Abrir avances del Congreso, encontrar criterios, completar la defensa y descargar el portafolio. |

Para el piloto se registra tiempo de entrada a la forja, dónde alguien se detiene, si encuentra la evidencia de salida y si logra volver al punto guardado. El aula puede avanzar con la versión imprimible mientras se resuelve una incidencia.

## Revisiones y entregas

Cada tarea concreta puede registrarse como issue cuando ingrese a la próxima tanda. La descripción indica episodio o asset, responsable, dependencia, evidencia de revisión y criterio de aceptación. El inventario puede actualizarse en el mismo cambio, con estado **por producir**, **por adaptar**, **en revisión** o **disponible**.

El PR de campaña concentra diseño y ruta. Cada entrega jugable agrupa código, datos y recursos del capítulo para revisar juntos. La versión que se use en aula queda identificada con su revisión de GitHub y una nota breve sobre episodios disponibles. [Inventario de producción](inventario-assets.csv)

