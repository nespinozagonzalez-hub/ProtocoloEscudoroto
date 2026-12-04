# Forja de personaje y dirección de arte

## Forja de S01

La forja termina con una credencial de la brigada y deja lista la entrada al primer turno. Todo el flujo debe poder completarse en unos tres minutos en tablet o computador.

| Pantalla | Acción | Resultado visible |
| --- | --- | --- |
| **Bienvenida** | Elegir **Crear credencial** o continuar con un perfil guardado. En equipos compartidos se puede abrir otro perfil o importar un respaldo. | El estudiante sabe cómo empezar y cómo retomar. |
| **Identidad** | Seleccionar IV A o IV B y escribir un alias de 2 a 20 caracteres. Se admiten tildes, números, espacios y guiones. | La credencial muestra curso y alias sin pedir el nombre legal. |
| **Retrato** | Elegir cualquiera de los seis personajes. Cada tarjeta muestra el nombre de referencia y un detalle visual. | La credencial actualiza la vista previa al seleccionar. |
| **Color** | Escoger uno de seis acentos etiquetados con nombre. | El borde y la insignia cambian de color. Una marca visible indica la selección. |
| **Primera habilidad** | Elegir Observación, Modelado, Archivo o Comunicación. | Se ve qué hace la ventaja inicial y en qué momento se usa. |
| **Confirmación** | Revisar la credencial y seleccionar **Entrar al hospital**. | El perfil se guarda en el dispositivo y la recepción abre el tutorial. |

Los retratos y colores se eligen de forma independiente. Los seis retratos con seis colores dan 36 combinaciones visuales. Desde la credencial se pueden editar alias, retrato y color. Los cambios conservan los episodios y evidencias del perfil. En equipos compartidos, cada perfil tiene un identificador local propio. Dos personas pueden usar el mismo alias sin compartir progreso.

Los roles de coordinación, análisis de datos, revisión de fuentes y comunicación se asignan en cada guardia. El juego ofrece las mismas herramientas, evidencias y condiciones a las seis opciones de retrato.

## Seis personajes seleccionables

El nombre de la ficha sirve para distinguir los seis retratos en la selección. El alias que escribe el estudiante aparece en diálogos, credencial y cuaderno.

| Retrato | Rasgos constantes para crear y revisar la pieza | Presentación breve | Archivo maestro |
| --- | --- | --- | --- |
| **Alma** | Pelo negro ondulado a la altura de los hombros, anteojos redondos y cejas marcadas. Acento turquesa en la muestra. | «Siempre parto preguntando qué se observó». | `alma.png` |
| **Javiera** | Trenzas recogidas, pecas suaves y media sonrisa. Acento coral en la muestra. | «Voy a ordenar las pistas antes de sacar conclusiones». | `javiera.png` |
| **Emilia** | Pelo corto rizado, audífono visible y expresión atenta. Acento morado en la muestra. | «Quiero escuchar más de una explicación». | `emilia.png` |
| **Diego** | Pelo oscuro corto, anteojos rectangulares y expresión tranquila. Acento jade en la muestra. | «Muéstrame el dato que falta y empezamos». | `diego.png` |
| **Elías** | Pelo largo amarrado, chaqueta azul bajo el uniforme y cejas gruesas. Acento ocre en la muestra. | «Si cambia un dato, vale la pena revisar la hipótesis». | `elias.png` |
| **Tomás** | Pelo rizado, pecas en mejillas y postura relajada. Acento celeste en la muestra. | «Quiero que esto se pueda explicar en una frase». | `tomas.png` |

La tanda combina tres retratos femeninos y tres masculinos. Todos muestran jóvenes de apariencia similar en edad, con el mismo nivel de detalle. Se aprueban juntos en una hoja de contacto de dos filas. La hoja permite comparar encuadre, legibilidad a tamaño reducido y reconocimiento de cada personaje.

### Especificación visual de los retratos

- **Estilo.** Pixel art detallado de RPG con formas limpias y luz suave de hospital. Encuadre de busto o medio cuerpo en tres cuartos. Cabello, rostro y postura proporcionan la identidad.
- **Consistencia.** Uniforme de brigada, credencial neutra sin letras dibujadas, línea de ojos a altura similar, expresión natural, borde completo y fondo transparente. El acento de color se agrega en la interfaz de la credencial.
- **Archivos.** PNG maestro transparente de 120 × 150 px. Exportación web de 480 × 600 px con escala por vecino más próximo y compresión sin pérdida. La tarjeta pequeña puede usar la misma exportación.
- **Variaciones.** Primera entrega con una pose aprobada por personaje. Entrada de credencial y cambio de selección mediante transiciones de interfaz. Las expresiones adicionales se producen cuando un diálogo las necesite.
- **Revisión.** Comparar a 72 px y a tamaño grande. Confirmar que ojos, distintivos y siluetas se distingan. Probar la tarjeta con el mismo retrato en distintos colores de credencial.

Como referencia de arte para producir la tanda, crear un retrato original de una persona joven integrante de una brigada escolar en un hospital ficticio. Aplicar los rasgos de la ficha, luz desde arriba a la izquierda, uniforme azul oscuro, pixel art limpio, fondo transparente y encuadre compartido. El alias, el nombre y el color de tarjeta se añaden en la interfaz.

## Identidad del hospital

| Elemento | Dirección visual |
| --- | --- |
| **Paleta base** | Azul noche `#101F2F`, pizarra `#24394B`, blanco frío `#EFF7F5`, turquesa `#65DCCB` y ámbar `#F2BC72`. Los acentos de credencial son turquesa, coral, morado, jade, ocre y celeste. |
| **Tipografía** | Texto de interfaz con una familia sans legible. El estilo arcade puede aparecer en títulos cortos. Casos, subtítulos y consignas usan texto HTML ampliable. |
| **Mapa** | Una planta ilustrada del hospital con seis áreas. Los controles de acceso se superponen en HTML y tienen nombres, estados y una vista en lista. |
| **Escenarios** | Recepción, consultas, laboratorio, territorio, sala de tecnología y auditorio. Luz tenue de turno nocturno en transiciones. Fondo sencillo detrás de gráficos y consignas. |
| **Personajes de la historia** | Retratos de Vega y Violeta con expresiones claras. Los pacientes conservan un encuadre coherente y se distinguen por rasgos e historia. La ficha del Paciente X muestra un registro anonimizado. |
| **Elenco de novela** | Lara Mella lleva una presilla de tela verde con dos puntadas cobre. Simón Salgado tiene un broche doblado y viste una prenda interior color óxido. Esteban Ferrer se distingue por la barba canosa y el blazer pizarra. |
| **Evidencia** | Gráficos, tablas, pedigríes y líneas de tiempo con título, unidades y respaldo textual. Se arman a partir de datos preparados para el curso. |
| **Feedback** | Icono, etiqueta y texto breve acompañan el estado. El color apoya los avisos, cambios de hipótesis y logros. |
| **Movimiento** | Transiciones cortas y opción de movimiento reducido. Los avisos tienen texto y pueden consultarse en el cuaderno. |
| **Sonido** | Cuatro sonidos breves de interfaz y dos ambientes opcionales. Sonido desactivado al ingresar, con control visible si se incorpora. |

### Tamaños y formatos de producción

| Recurso | Maestro y exportación propuesta | Uso |
| --- | --- | --- |
| Retratos | PNG transparente 120 × 150 px y WebP 480 × 600 px sin pérdida | Forja, consulta y diálogos. |
| Escenarios y mapa | PNG 384 × 216 px y WebP 1152 × 648 px | Fondo y navegación. |
| Iconos de interfaz | PNG transparente de 24 × 24 px y variante de 48 × 48 px | Navegación con etiquetas de texto. |
| Insignias y hallazgos | PNG transparente de 48 × 48 px y variante de 96 × 96 px | Archivo y cuaderno con leyenda. |
| Secuencias | Guion Markdown, capas de arte reutilizables, texto y transcripción | Cinco entradas o cierres de capítulo. |
| Sonidos | WAV maestro y OGG o MP3 de distribución | Eventos cortos y dos ambientes de bajo volumen. |
| Tablas y gráficos | Fuente JSON o CSV y versión HTML imprimible | Comparar datos ficticios con precisión. |

## Orden de producción visual

1. Aprobar una hoja de estilo con paleta, uniforme, un ejemplo de retrato, una tarjeta y un fragmento de recepción.
2. Producir los seis avatares como una sola tanda. Preparar a Vega, Rosa, recepción, consulta y el mapa para el primer recorrido.
3. Añadir escenario y retrato cuando su episodio entre en la próxima entrega. Revisar los retratos de Escudo Roto como una tanda de cinco para que sean coherentes entre sí.
4. Montar las secuencias con fondos y retratos aprobados. Guardar los maestros, exportaciones, atribuciones y guiones con los nombres del inventario.
5. Probar en tablet y computador. Revisar legibilidad del retrato, ampliación de texto, teclado, vista de selección y descarga de recursos.

[Inventario de piezas y criterios de entrega](inventario-assets.csv) · [Planchas de elenco y fotogramas](cinematicas.md) · [Ventajas que se eligen en la forja](sistema-rpg.md)

