---
version: 1
slug: "src-ui-gamescreen-tsx"
primary_target: "src/ui/GameScreen.tsx"
related_targets: []
---

# Pantalla de partida

Scope: pantalla de partida (mesa, mano, efectos). La pantalla de inicio tiene su propio brief (src/ui/Setup.tsx). Modo: Experience (el jugador está dentro del juego), con controles que deben leerse al instante como en una herramienta.

Audiencia y tarea: Hugo y Mario prueban su juego en PC; quieren espectáculo pero a veces ir rápido. Desde la publicidad llegan jugadores en el teléfono, que juegan acostado a pantalla completa. Restricciones: arte y sonido propios, escritorio y teléfono en horizontal, interruptor Cinemático/Rápido siempre visible, música que se acelera al final.

## Direction contract

THESIS: La partida es una riña alrededor de una mesa redonda de taberna vista desde arriba, en pixel art. El círculo de luchadores es la regla de proximidad hecha visible y cada golpe viaja de un asiento a otro. Rechaza la mesa genérica de paneles flotantes con emojis.

OWN-WORLD: Píxel nítido a escala 3. Suelo de losas azul-noche con tramado, mesa redonda de tablones ocre, antorchas parpadeantes, luz cálida al centro. Paneles de madera oscura con borde de píxel muescado y remaches dorados. Vida en corazones de píxel, armadura en escudos de píxel. Naipes de pergamino oscuro con marco del color del tipo y sprite 16×16 propio. Tipografía pixel (Pixelify Sans). Luchadores de 16×16 por asiento.

STORY: De un vistazo se sabe quién está cerca o lejos, qué arma tiene cada uno y cuánta vida le queda. Cada golpe, bloqueo y muerte se siente con imagen y sonido. La música se tensa cuando la partida se acerca al final.

FIRST VIEWPORT: Mesa redonda llenando el centro con el Cofre de Armas y el dado clavados en ella. Rivales sentados en el borde con su luchador, corazones y arma. Tu luchador abajo al centro, maldiciones a la izquierda y bendiciones a la derecha, la mano en abanico debajo. Botón de turno a la derecha. Registro como pergamino a la derecha. Arriba a la derecha, siempre visibles: Cinemático/Rápido, música y efectos.

FORM: Firma: el ataque. El arma del atacante vuela en arco hasta el objetivo; impacto con destello, sacudida proporcional al daño, chispas de píxel, número de daño y sonido; un bloqueo la hace rebotar con chispa y "clang". Posición: dirección fijada por el brief (pixel art pedido por Hugo). seed: none (dirección fijada por el brief, sin tirada)

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Direction contract: teléfono horizontal

THESIS: En un teléfono acostado ves la mesa desde tu silla: el borde de la mesa es un arco y los rivales se sientan en él, los vecinos (cercanos) en las puntas junto a ti y los lejanos arriba, enfrente. Rechaza la mesa de escritorio encogida, con la crónica comiéndose un tercio de la pantalla.

OWN-WORLD: El mismo de arriba: madera, remaches, pergamino, corazones y naipes de píxel. Asientos compactos en una sola ficha (retrato, nombre, etiqueta CERCANO/LEJANO, vida, arma, cartas en mano).

STORY: Quien juega en el teléfono sabe sin leer quién le queda cerca, toca un naipe de su mano y lo juega con el pulgar derecho, sin buscar nada fuera de pantalla.

FIRST VIEWPORT: Franja arriba: Menú, fases del turno y Rápido/sonido/crónica. Centro: medio óvalo de mesa con los rivales sobre el arco y el Cofre de Armas y el mazo al medio. Abajo a la izquierda tu ficha (retrato, corazones, arma); abajo al centro la mano en abanico asomando, el naipe elegido sube completo; abajo a la derecha, bajo el pulgar, los botones de acción. La crónica se abre como pergamino lateral y su última línea queda a la vista.

FORM: Firma: el arco de asientos, donde la cercanía es posición. Estructura dealt 4 de la lista propia (Mesa en arco), la tirada que lideró la ronda y elegida por Hugo. seed: seed:0547e6cb545e899f

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Unresolved

- El teléfono vertical conserva el diseño de columna de v0.4.2; solo el horizontal sigue la mesa en arco.
