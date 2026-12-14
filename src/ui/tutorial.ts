// Partida guiada interactiva: crea un estado controlado de 4 jugadores sobre el motor real
// para enseñar proximidad, dado gratis, cartas, ataque y defensa en ~1 minuto.

import {
  createGame,
  makeRandom,
  WEAPON_DIE,
  type Action,
  type CardInstance,
  type GameState,
  type PlayerId,
  type WeaponId,
} from '../engine';
import type { Lang } from './settings';

/** Busca una semilla rng cuya primera tirada del Dado de Armas caiga exactamente en `target`. */
function rngForWeapon(target: WeaponId): number {
  const idx = WEAPON_DIE.indexOf(target);
  for (let seed = 1; seed < 500; seed++) {
    const r = makeRandom(seed);
    if (Math.floor(r() * WEAPON_DIE.length) === idx) return seed;
  }
  return 1;
}

/** Extrae una carta por `defId` del mazo (o crea una instancia si ya estaba repartida). */
function takeCard(pool: CardInstance[], defId: string, uidFallback: string): CardInstance {
  const i = pool.findIndex((c) => c.defId === defId);
  if (i >= 0) return pool.splice(i, 1)[0];
  return { uid: uidFallback, defId };
}

/** Crea el estado inicial determinista de la partida guiada. */
export function createTutorialState(lang: Lang): GameState {
  const names =
    lang === 'en'
      ? ['You', 'Bard', 'Archer', 'Knight']
      : ['Tú', 'Bardo', 'Arquera', 'Caballero'];

  const s = createGame({
    players: names.map((name, i) => ({ name, isBot: i !== 0 })),
    seed: 202605,
    firstPlayer: 0,
    shuffleSeats: false,
  });

  // Reunimos todas las cartas en el mazo para repartir manos exactas y limpias.
  const pool: CardInstance[] = [...s.deck];
  for (const p of s.players) {
    pool.push(...p.hand);
    p.hand = [];
  }

  // Mano inicial del jugador (4 cartas; al lanzar el dado robará 1 Pócima Curativa = 5).
  s.players[0].hand = [
    takeCard(pool, 'determinacion', 'tut_det'),
    takeCard(pool, 'armadura_laton', 'tut_arm'),
    takeCard(pool, 'escudo', 'tut_esc'),
    takeCard(pool, 'esquiva', 'tut_esq'),
  ];
  s.players[0].weapon = null;

  // Rivales con armas distintas y sin defensas en mano para que el golpe del paso 4 entre limpio.
  s.players[1].weapon = 'daga'; // Cercano (izquierda): nos atacará en el paso 5
  s.players[1].hand = [
    takeCard(pool, 'regalo_del_cielo', 'tut_b1'),
    takeCard(pool, 'pocima_curativa', 'tut_b2'),
  ];

  s.players[2].weapon = 'arco'; // Lejano (enfrente)
  s.players[2].hand = [
    takeCard(pool, 'regalo_del_cielo', 'tut_a1'),
    takeCard(pool, 'piedras', 'tut_a2'),
  ];

  s.players[3].weapon = 'garrote'; // Cercano (derecha)
  s.players[3].hand = [
    takeCard(pool, 'pocima_curativa', 'tut_k1'),
    takeCard(pool, 'determinacion', 'tut_k2'),
  ];

  // El tope del mazo (el final del arreglo) será lo que robe el jugador tras el dado.
  const topDraw = takeCard(pool, 'pocima_curativa', 'tut_draw');
  s.deck = [...pool, topDraw];

  // Fijamos el RNG para que el primer lanzamiento de dado del jugador saque la Espada (3/0).
  s.rng = rngForWeapon('espada');

  return s;
}

/** Comportamiento guionado del bot Bardo durante el tutorial: ataca directo al jugador para enseñar defensas. */
export function tutorialBotAction(s: GameState, actor: PlayerId): Action | null {
  if (!s.prompt || s.prompt.player !== actor) return null;
  if (actor === 1) {
    switch (s.prompt.kind) {
      case 'weapon':
        return { type: 'skipRoll' };
      case 'play':
        return { type: 'skipPlay' };
      case 'attack':
        return { type: 'attack', target: 0 };
      case 'defend':
        return { type: 'noDefense' };
    }
  }
  if (s.prompt.kind === 'defend') return { type: 'noDefense' };
  return null;
}

export type TutorialStage = 0 | 1 | 2 | 3 | 'waitDefend' | 4 | 5;
