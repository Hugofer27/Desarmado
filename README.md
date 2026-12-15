# Desarmado

Juego de cartas de pelea para 2 a 6 jugadores, de **Ludika**, creado por Hugo Escobar y Mario Flores. Cada uno empieza desarmado, con 10 PV y 5 cartas; consigue armas con el dado y pega según quién está cerca o lejos en la mesa. Gana el último en pie.

Este repositorio es la versión digital, hecha para jugarlo, probar cartas nuevas y balancearlo.

**Jugar ahora:** <https://desarmado.pages.dev/>

> © 2026 Ludika. **Todos los derechos reservados.** No es código abierto: el juego, sus reglas, cartas, personajes, arte, música y código no se pueden copiar, modificar ni distribuir sin permiso escrito de los autores. Ver [LICENSE](LICENSE).

- **Versión actual:** v0.5.1 (diciembre 2026). Mazo estándar de 85 cartas y 6 armas, más Puños.
- **Reglas:** [REGLAS.md](REGLAS.md) (v0.5).
- **¿Primera vez?** En el inicio, **Cómo jugar** abre un tutorial guiado sobre la mesa real.
- **Para programar (o pedirle cambios a una IA):** [AGENTS.md](AGENTS.md).

## Jugar online con amigos

1. Abre el juego y pulsa **Jugar online**. Se crea una sala con un código de 5 letras.
2. Pulsa **Copiar link** y mándaselo a tus amigos (WhatsApp, Discord…).
3. Ellos abren el link, ponen su nombre y entran a tu sala.
4. Eliges cuántos luchadores son (los asientos libres los juegan bots) y pulsas **¡A la riña!**

Quien crea la sala es el **anfitrión**: su navegador corre la partida y los bots, así que no debe cerrar la pestaña.

- **Si a un invitado se le corta la conexión**, un bot juega por él mientras tanto y su pantalla muestra "Reconectando": vuelve solo a su asiento en cuanto hay conexión (lo intenta durante 2 minutos; después queda el botón **Reintentar**). Si recarga la página, también vuelve solo. Desde otro dispositivo, basta abrir el link con el mismo nombre.
- **Se puede entrar a mitad de partida.** Tocando **Sala XXXXX** arriba se copia el link. Quien entra toma el asiento de un bot vivo (con su mano y sus PV); si no queda ninguno, espera en la sala y entra en la revancha. Máximo 6 jugadores.

La conexión es directa entre navegadores (WebRTC con [PeerJS](https://peerjs.com)); su servidor público solo sirve para que los navegadores se encuentren. En algunas redes muy cerradas (oficinas, universidades) puede no conectar.

## Correrlo en tu computadora

Necesitas [Node.js](https://nodejs.org) 22.12 o más nuevo (la publicación usa Node 24).

```bash
npm install
npm run dev
```

Abre <http://localhost:5173>.

## Cómo se juega en pantalla

- **Cómo jugar** (en el inicio): tutorial interactivo paso a paso. En plena partida, el botón **?** abre una guía rápida de reglas, armas y cartas.
- **Idioma**: español o inglés, con el botón del inicio.
- **Ritmo**: arriba a la derecha eliges **Cine** (animaciones completas) o **Rápido** (para probar sin esperar). **Espacio** salta la animación en curso. Al lado, los botones de música y efectos.
- **Inicio:** eliges de 2 a 6 jugadores, cada uno Humano o Bot. Con varios humanos se juega en la misma pantalla y la mano se tapa al cambiar de jugador.
- **Fases del turno:** arriba se marca en qué fase va el turno. Al lado, y en la pila de la mesa, se consulta el descarte (de la carta más reciente a la más antigua).
- **Fase Arma:** "Lanzar dado" (gratis, todos los turnos) o "No lanzar".
- **Fase Jugar:** las cartas jugables brillan en verde. Haz clic en una carta y después en el objetivo (los asientos válidos brillan en rojo). Las cartas sin objetivo se confirman con un segundo clic o con "Jugar".
- **Te atacan:** aparece un aviso rojo con el daño. Tus defensas útiles brillan en azul. Haz clic en una o pulsa "Recibir golpe".
- **Mesa:** cada rival muestra vida (corazones), armadura (escuditos azules), arma con su daño cercano/lejano, y si está cercano o lejano respecto a ti. En tu tablero, las maldiciones están a la izquierda y las bendiciones a la derecha.
- **Crónica:** a la derecha queda todo lo que pasó.

### Modo dev

Se activa en el inicio. Sirve para probar cartas sin esperar a robarlas:

- dar cualquier carta a cualquier jugador;
- fijar PV y dar armas;
- ver las manos de todos;
- deshacer tu última jugada.

## Arte y sonido

Todo el arte es pixel art escrito como texto en `src/ui/pixel/sprites.ts` (botón "Ver arte" en el inicio). Los efectos de sonido y la música se sintetizan en el navegador. Hay tres canciones que rotan (Giga de taberna, Marcha del duelo y Vals de la jarra); pasa el mouse sobre el botón de música para ver cuál suena. La música se acelera cuando la partida se acerca al final.

## Compendio de cartas

En el inicio, **Compendio de cartas** muestra todas las cartas y armas con su **% de victorias estimado**: de los bots que usaron esa carta en partidas simuladas, cuántos ganaron, y cuánto se aleja de la carta promedio. Sirve para ver de un vistazo qué cartas están rotas y cuáles no sirven.

Los números salen de `src/data/card-stats.json`. Después de cambiar o agregar cartas, recalcúlalos:

```bash
npm run stats                    # 1500 partidas de 2 a 6 jugadores (~1 minuto)
npm run stats -- --games 100     # prueba rápida
npm run stats -- --games 4000    # más partidas = números más confiables
```

Con 100 partidas los números se mueven bastante entre corridas; para decidir cambios de balance, mejor usar 1000 o más.

## Balance

```bash
npm run sim -- --games 1000 --players 4
```

Juega partidas bot contra bot y muestra el porcentaje de victorias por arma, el daño por arma y las cartas más jugadas. Los bots son simples: los números orientan, no deciden.

## Estado

- **v0.1** (noviembre 2026): juego local completo con pixel art, animaciones y sonido.
- **v0.2**: **el juego ya funciona online.** Podemos jugar juntos solo con un link, como en Duel Links: uno crea la sala, le manda el link al otro y listo. También tiene el Compendio de cartas y se publica solo en GitHub Pages.
- **v0.3**: baraja Test 2 (85 cartas) como estándar, ajustes de Garrote, Daga y Hacha, tipografía nueva y botón Copiar baraja en el Compendio.
- **v0.4**: dado de armas gratis y opcional cada turno, idioma español/inglés, vista móvil, fases del turno y descarte a la vista. Online: reconexión automática y entrar a mitad de partida.
- **v0.5** (diciembre 2026): tutorial interactivo **Cómo jugar**, guía rápida (**?**) en plena partida, placa con el título DESARMADO, rótulo Cercano/Lejano más grande y, al reconectarse online, se entra directo a la partida en vivo sin repetir animaciones.
- **v0.5.1** (diciembre 2026): **el juego se mudó a <https://desarmado.pages.dev/>** (Cloudflare Pages). El link viejo de GitHub redirige solo, también los links de sala (`#sala=...`). Las preferencias guardadas (música, efectos, Cinemático/Rápido e idioma), las barajas personalizadas del Compendio y el nombre y los asientos recordados se guardan por dirección, así que en el link nuevo empiezan una vez en los valores por defecto. Además: el menú de inicio entra en una sola pantalla en laptops (dos columnas), enlaces a Instagram, Facebook y TikTok del proyecto, aviso de derechos de autor a nombre de Ludika ([LICENSE](LICENSE)) y README al día.
- Hasta ahora se usaron unos **50 USD de API** (Claude) para desarrollarlo.

## Lo que aprendimos en las primeras partidas

- **Falta balance y variedad.** El juego se siente monótono y lento: hay que trabajar el balance y sumar dinámicas nuevas.
- **Vale la pena una versión solo para 2 personas.** Con 2 jugadores todos son cercanos y varias cartas pierden sentido; un modo pensado para 2 podría ser el más jugado entre nosotros.
- **Tirar el dado estando armado casi nunca tiene sentido.** Pierdes tu carta del turno y eso es demasiado tiempo perdido. *(Resuelto en v0.4.0: el dado es gratis y opcional en todos los turnos.)*
- **El Arco es malísimo.** Con 2 o 3 jugadores no hay lejanos, así que casi siempre pega 1.

## Cartas nuevas propuestas

| Carta | Tipo | Efecto | Para qué |
|---|---|---|---|
| Ácido | Misterio | Quita 2 PA de la armadura de un jugador. | Romper armaduras sin depender del Garrote. |
| Último aliento | Misterio | Solo si tienes 3 PV o menos: curas 3 PV y robas 1 carta. | Dar opciones de remontar. |
| Herrero | Bendición | Tu arma actual hace +1 de daño mientras la tengas. | Que valga la pena cuidar y mejorar un arma. |
| Parada | Defensa | Bloquea un ataque lejano y robas 1 carta. | Una defensa que además premia. |

## Hoja de ruta

1. ✅ **Jugar online.** Sala con link; cada uno desde su computadora.
2. ✅ **Galería de cartas.** Compendio con el % de victorias estimado de cada carta.
3. ⏳ **Balance y variedad.** Ajustar las cartas más fuertes y más débiles, arreglar el Arco, y sumar las cartas nuevas propuestas.
4. ⏳ **Versión para 2 jugadores.** Reglas pensadas para 2 (por ejemplo, poder acercarse o alejarse como acción).
5. ⏳ **Crear cartas fácil.** Un editor dentro del juego para inventar una carta (nombre, tipo, texto, copias y arte) y probarla en una partida sin tocar código.

## Colaborar

Solo Hugo y Mario trabajan en el repositorio, como colaboradores de GitHub. Nadie más puede subir cambios.

1. Bajas el proyecto y lo corres:

   ```bash
   git clone https://github.com/Hugofer27/Desarmado.git
   cd Desarmado
   npm install
   npm run dev
   ```

2. Haces cambios (a mano o con tu IA: que lea primero [AGENTS.md](AGENTS.md)), revisas que todo pase y los subes:

   ```bash
   npm test
   npm run build
   git add -A
   git commit -m "Nueva carta: Bomba de Humo"
   git pull --rebase
   git push
   ```

Cada push a `main` publica el juego solo en <https://desarmado.pages.dev/> en un par de minutos: lo hace Cloudflare Pages, que corre `npm test` y `npm run build` antes de publicar. Si los tests **o el build** fallan, no se publica: `npm test` solo prueba el motor, y `npm run build` además revisa los tipos de TypeScript de todo el juego. Un push a otra rama no toca el juego publicado: crea una vista previa en un link propio (`<código>.desarmado.pages.dev`).

El link viejo, <https://hugofer27.github.io/Desarmado/>, ya no tiene el juego: solo redirige al nuevo, y los links de sala viejos siguen funcionando.

**Si trabajas en una rama** (por ejemplo `v0.5`), súbela y abre un pull request hacia `main`. En cada pull request corren los mismos tests y build, sin publicar: si sale en rojo, no se acepta hasta arreglarlo. Si traes `main` a tu rama con un merge, corre otra vez `npm test` y `npm run build` antes de subir: al resolver conflictos es fácil quedarse con una mitad de cada lado y que el juego deje de compilar.

## Derechos de autor

© 2026 Ludika. Todos los derechos reservados.

Ludika es el sello con el que Hugo Escobar y Mario Flores publican sus juegos. Desarmado (el juego de cartas físico y esta versión digital) es obra original de sus dos autores: el nombre, las reglas y mecánicas, los textos de reglas y cartas, las cartas, las armas, los personajes, el pixel art, la música, los sonidos y el código. Este repositorio **no** tiene licencia de código abierto. Sin permiso escrito de los autores no se puede copiar, modificar, distribuir, vender ni usar como base para otro juego. Los términos completos están en [LICENSE](LICENSE).

Las bibliotecas y fuentes de terceros (React, PeerJS, fuentes Alegreya) conservan sus propias licencias.
