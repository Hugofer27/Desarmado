---
version: 1
slug: "src-ui-setup-tsx"
primary_target: "src/ui/Setup.tsx"
related_targets: []
---

# Menú principal (inicio)

Scope: la primera pantalla del juego y la pantalla "Preparar la riña" que sale de ella. Modo: Experience (el juego manda desde el primer vistazo).

Audiencia y tarea: gente que llega desde TikTok o Instagram al link, casi siempre en el teléfono, y Hugo y Mario que prueban reglas en PC. Tarea: entrar a pelear con un toque; los ajustes (luchadores, nombres, baraja, ritmo, dev, semilla) quedan a un toque más, nunca delante.

Restricciones: mismo mundo de DESIGN.md (pixel art de taberna, madera, pergamino, oro). Todo el texto en español con su versión en inglés (i18n). Funciona en teléfono horizontal (844 × 390), vertical y escritorio.

## Direction contract

THESIS: El menú es tu primera mano: cada opción es un naipe del juego y se elige como se juega una carta. Rechaza el formulario de configuración como portada y la columna de botones apilados.

OWN-WORLD: El borde de la mesa redonda de tablones asoma arriba con la placa DESARMADO y el mazo boca abajo; debajo, cinco naipes de pergamino en abanico con marco del color de su tipo (Ataque rojo, Evento naranja, Bendición dorada, Misterio violeta, Armadura acero), cinta oscura con el nombre, recuadro tramado con un sprite propio y etiqueta negra.

STORY: Quien llega entiende en un segundo que es un juego de cartas de pelea, toca el naipe levantado y ya está jugando contra bots. Los curiosos ven online, guía, compendio y arte como cartas hermanas.

FIRST VIEWPORT: Arriba al centro la placa DESARMADO sobre el arco de la mesa, con el lema y una ficha de madera "4 luchadores · Ajustar". Mazo boca abajo a la derecha. Abajo, el abanico ocupa todo el ancho: ¡A la riña! al centro, levantado y con contorno dorado; Cómo jugar y Jugar online a la izquierda, Compendio y Ver arte a la derecha. Idioma arriba a la izquierda, sonido y redes arriba a la derecha, © y versión en una línea chica.

FORM: Firma: el naipe que se levanta al pasar o enfocar y se juega al tocarlo; el central nace levantado. Estructura dealt 3 de la lista propia (La mano de inicio), elegida por Hugo en la ronda de superficie. seed: seed:879eed2432dffe8f

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Unresolved

- iPhone no permite pantalla completa desde Safari: se cubre con "Agregar a inicio" (manifest en horizontal).
