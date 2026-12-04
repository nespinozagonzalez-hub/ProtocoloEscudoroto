# Árbol de decisiones · Expedientes cruzados

Ocho decisiones cambian quién habla por la brigada, qué consigue a cambio y qué responsabilidad queda escrita. Algunas respuestas cuidan una relación o dan espacio para una revisión. Otras consiguen un beneficio real mientras usan una voz prestada, explotan una noticia o protegen a alguien del registro. La temporada muestra ese beneficio y vuelve sobre la persona que pagó su costo.

[Explorador del árbol](arbol-interactivo.html) · [Datos de decisiones](decisiones-temporada.json) · [La prueba cinematográfica de S10](arte/prueba-cinematica.html) · [Guiones de temporada](narrativa.md)

## Del borrador al primer quiebre

```mermaid
flowchart TD
  A["S06 · El borrador de Lía"] --> B["S10 · El pacto de Simón"]
  B --> C["S13 · Violeta usó la nota"]
  C --> D{"¿La brigada atribuyó un respaldo o avaló el pacto?"}
  D -->|Sí| E["S14 · Reparar, separar o cargarle la falta"]
  D -->|Pendiente o sin aval| F["S14 · Reparar o separar"]
  E --> G["S20 · Violeta comparece o deja su declaración"]
  F --> G
```

| Nodo | Decisiones disponibles | Consecuencia posterior |
| --- | --- | --- |
| **S06 · La firma que abre una puerta** | Guardarlo, autorizar dos líneas o usar el nombre de la brigada para forzar una respuesta. | La última opción consigue acceso temprano. Lara ve su nombre atribuido. S13 muestra el antecedente cuando llega la nota de Violeta. |
| **S10 · El precio del turno** | Sostener con reparo, impugnar o avalar como decisión de todos. | S14 ofrece lectura del reparo, apertura de Lara o cita privada para el jugador. El aval protege las tardes y presenta una cesión discutida como unánime. |
| **S14 · Quién paga por el borrador** | Corregir junto a Violeta o firmar por separado. Si ya atribuiste o avalaste una voz colectiva, puedes dejar que Violeta cargue sola. | Esa tercera opción deja al jugador conduciendo la revisión. En S20 Violeta queda fuera de la reunión y su aclaración entra por Archivo. |

## Del temporal al Congreso

```mermaid
flowchart TD
  A["S16 · Ingreso 17 y decisión de compañía"] --> B{"S19 · ¿La filiación quedó expuesta al comité?"}
  B -->|Sí| C["S21 · Responsabilidades en sala o por escrito"]
  B -->|Carta custodiada o línea autorizada| D["S21 · Puede ofrecerse una reserva"]
  C --> E["S22 · Ensayo o respuesta por tus decisiones"]
  D --> E
  E --> F{"¿Aceptaste la reserva y sigue vigente?"}
  F -->|Sí| G["S23 · Tres cierres comunes y pacto reservado"]
  F -->|Reserva ausente o rectificada| H["S23 · Tres cierres comunes"]
```

| Nodo | Decisión y costo concreto | Dónde vuelve |
| --- | --- | --- |
| **S16 · Una noticia sin nombre** | Acompañar a Simón, cuidar al grupo o usar el aviso del fallecimiento para exigir audiencia. La tercera abre la sala antes de tener una identidad y pone distancia con Simón. | S19 distingue el recuerdo de esa noche. El nombre de Lara se confirma en el mismo momento del episodio para todas las rutas. |
| **S19 · Lo que Lara dejó autorizado** | Guardar la carta, leer la línea que Lara autorizó o presentar al comité la filiación reservada. La última obliga a responder por un posible conflicto y rompe el acuerdo de Lara. | S21 cierra el trato reservado si la filiación llegó a la sala. S22 y S24 distinguen lo autorizado de lo que se expuso. |
| **S21 · El retiro de Ferrer** | Citar a los adultos a la sala, exigir declaraciones propias o aceptar que el retiro deje la negociación bajo reserva. | El acuerdo reservado conserva interlocución y ofrece sostener las tardes. S22 permite romperlo a costa del lugar preferente. |
| **S22 · Quién firma tu versión** | Sin decisiones comprometedoras, la brigada ensaya. Si hay responsabilidad propia, puede incluirla en una corrección pública, admitirla en privado o sostener la primera versión. | Sólo la corrección pública abre el acta con tu nombre y quita el acceso o la conducción que obtuviste. La primera escena y los efectos que ya ocurrieron permanecen en la historia. |
| **S23 · Las dos tardes** | Rectificar, sostener con disenso o pedir una revisión independiente. La continuidad bajo reserva aparece cuando se acordó en S21 y sigue vigente al llegar. | S24 muestra qué pasa con las tardes y quién firma. El final reservado mantiene dos tardes y deja pendiente quién cedió la voz de la brigada. |

## Cuatro desenlaces

| Acta | Qué obtiene la brigada | Qué queda pendiente |
| --- | --- | --- |
| **Rectificación** | Una tarde piloto por sector y una corrección visible. | Los dos grupos deben cotejarse antes de sostener la distribución. |
| **Disenso registrado** | Dos tardes provisionales y una objeción escrita con nombre. | La recomendación sigue discutida y se fija qué registro falta. |
| **Revisión independiente** | Una verificación a cargo de otro equipo y una tarde común abierta. | La segunda tarde espera ese cotejo. Simón vuelve a revisar el horario con su hermana. |
| **Continuidad bajo reserva** | Dos tardes aseguradas hasta el cierre del piloto y acceso a la presidencia. | La corrección técnica queda publicada. El renglón sobre quién cedió el turno sigue pendiente. |

## Cómo se guarda y cómo se recupera

- El perfil registra **qué eligió** por ID de decisión y episodio. Elegir un diálogo distinto no cambia la evidencia de la evaluación.
- Las marcas de responsabilidad son hechos de la historia. Una escena las usa para ofrecer una respuesta o cerrar un trato. Quien vuelve de una ausencia recibe la recapitulación neutral y accede al caso, a sus datos y a la decisión de la semana actual.
- Antes de confirmar se muestra qué se consigue y qué se arriesga. El diálogo posterior muestra qué hizo el personaje que recibió el efecto. El explorador muestra además las condiciones de cada rama para revisar el guion.
- Los apoyos de Archivo o Comunicación ayudan a comparar actas o escuchar una objeción. El jugador conserva la última palabra y la misma cantidad de marcas de guardia por completar el expediente.
- El explorador permite revisar una elección previa y volver a recorrer desde ahí. En la campaña, probar otra variante desde el cuaderno se hará como repaso, conservando el acta que el perfil confirmó.

### Rutas de comprobación

| Ruta | Elecciones decisivas | Qué debe verse |
| --- | --- | --- |
| **Reparar incluso con costo** | Atribuir el borrador, avalar, cargar a Violeta, aceptar la reserva y corregir en público en S22. | S14 deja fuera a Violeta, S20 llega su aclaración y S23 abre la corrección con tu nombre. El cierre reservado queda bloqueado. |
| **El trato que se sostuvo** | Avalar, aceptar la reserva y conservar en S22 la versión que circuló. | El Congreso ofrece el cierre reservado con dos tardes y un acta que deja pendiente a quién se le cedió la representación. |
| **Explicar la falta y cruzar otro límite** | Conservar el borrador, impugnar el pacto, exponer la carta y asumir la exposición en S22. | Ferrer declara y se aparta. La carta ya fue escuchada. La corrección deja constancia y cambia las siguientes intervenciones. |
| **Sin decisiones registradas** | Recapitular los encuentros previos. | Sale una versión neutral de cada escena, con los hechos de la temporada y los desenlaces comunes disponibles. |

[Progresión y reglas de las ayudas](sistema-rpg.md) · [Cinemáticas](cinematicas.md)

