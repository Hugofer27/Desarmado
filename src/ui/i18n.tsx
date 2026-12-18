// Traducciones Español / Inglés para toda la interfaz, cartas, armas y crónica.
// El motor sigue en español (ids y lógica intactos); aquí se traduce lo que ve el jugador.

import {
  CARD_TYPE_LABEL,
  getCardDef,
  weaponDef,
  type CardType,
  type Proximity,
  type WeaponId,
} from '../engine';
import { audio } from './audio/audio';
import { updateSettings, useSettings, type Lang } from './settings';

export type { Lang };

export function useLang(): Lang {
  return useSettings().lang;
}

export function LangToggle({ compact }: { compact?: boolean }) {
  const lang = useLang();
  const next: Lang = lang === 'es' ? 'en' : 'es';
  return (
    <button
      type="button"
      className={`lang-btn${compact ? ' lang-btn--compact' : ''}`}
      onClick={() => {
        audio.unlock();
        audio.play('click');
        updateSettings({ lang: next });
      }}
      title={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
      aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
    >
      <span className={lang === 'es' ? 'is-on' : ''}>ES</span>
      <span className="lang-btn__sep">/</span>
      <span className={lang === 'en' ? 'is-on' : ''}>EN</span>
    </button>
  );
}

// ------------------------------------------------------------------ tipos, armas y cartas

const CARD_TYPE_EN: Record<CardType, string> = {
  astucia: 'Cunning',
  defensa: 'Defense',
  evento: 'Event',
  armadura: 'Armor',
  misterio: 'Mystery',
  maldicion: 'Curse',
  bendicion: 'Blessing',
};

export function cardTypeLabel(type: CardType, lang: Lang): string {
  return lang === 'en' ? CARD_TYPE_EN[type] : CARD_TYPE_LABEL[type];
}

const WEAPON_EN: Record<WeaponId | 'punos', { name: string; text: string }> = {
  punos: { name: 'Fists', text: 'Default when unarmed.' },
  espada: { name: 'Sword', text: 'No special effect.' },
  daga: { name: 'Dagger', text: 'If you use Shield or Ricochet Shield, you lose the Dagger.' },
  arco: { name: 'Bow', text: 'No special effect.' },
  hacha: { name: 'Axe', text: 'After attacking with it, you become Prostrated (skip your next turn).' },
  mangual: { name: 'Flail', text: 'Cannot be blocked with Shield or Ricochet Shield.' },
  garrote: { name: 'Club', text: 'When it hits and deals damage, draw 1 card.' },
};

export function weaponName(w: WeaponId | null, lang: Lang): string {
  const def = weaponDef(w);
  return lang === 'en' ? WEAPON_EN[def.id].name : def.name;
}

export function weaponText(w: WeaponId | null, lang: Lang): string {
  const def = weaponDef(w);
  return lang === 'en' ? WEAPON_EN[def.id].text : def.text;
}

const CARDS_EN: Record<string, { name: string; text: string; effect?: string }> = {
  determinacion: {
    name: 'Resolve',
    text: 'Your next attack deals +2 damage.',
  },
  francotirador: {
    name: 'Sniper',
    text: 'Your next far attack deals double damage.',
  },
  brincon: {
    name: 'Double Strike',
    text: 'You may make 2 attacks this turn.',
  },
  escudo: {
    name: 'Shield',
    text: 'Block an attack. Does not work against Flail.',
  },
  esquiva: {
    name: 'Dodge',
    text: 'Dodge an attack: damage is negated. Does not count as a block.',
  },
  escudo_rebote: {
    name: 'Ricochet Shield',
    text: 'Block an attack and redirect it to another player (even the attacker). Does not work against Flail.',
  },
  contraataque: {
    name: 'Counterattack',
    text: 'Block an attack and immediately attack the attacker with your weapon.',
  },
  desarmado: {
    name: 'Disarmed',
    text: "Return a player's weapon to the Chest, steal 1 random card from their hand, and roll the Weapon Die.",
  },
  trueque: {
    name: 'Swap or Steal',
    text: "Swap your weapon with another player's. If you have no weapon, steal theirs.",
  },
  rotacion: {
    name: 'Rotation',
    text: 'Each player passes their weapon to the next player in turn order.',
  },
  reajuste: {
    name: 'Reset',
    text: 'All players with more HP than you are disarmed, all other players discard 1 random card, and you pick a weapon from the Chest. (Unique)',
  },
  sin_camiseta: {
    name: 'Shirtless',
    text: 'Destroy all equipped armors in play.',
  },
  decidido: {
    name: 'Decisive',
    text: 'Choose a weapon from the Chest (lost at end of turn) and recover 1 card from the discard pile to your hand.',
  },
  armadura_laton: {
    name: 'Brass Armor',
    text: 'Equip: +2 AP. AP absorbs damage before HP. Cannot be played if you already have armor.',
  },
  armadura_acero: {
    name: 'Steel Armor',
    text: 'Equip: +3 AP. AP absorbs damage before HP. Cannot be played if you already have armor.',
  },
  armadura_magica: {
    name: 'Magic Armor',
    text: 'Equip: +5 AP. AP absorbs damage before HP. Cannot be played if you already have armor.',
  },
  elixir_de_vida: {
    name: 'Elixir of Life',
    text: 'If you have less than 10 HP, raise your HP to 10.',
  },
  piedras: {
    name: 'Stones',
    text: 'Deal 1 direct HP loss to a player. Not an attack: unblockable and ignores armor.',
  },
  pocima_curativa: {
    name: 'Healing Potion',
    text: 'Heal 4 HP. Can exceed 10 HP.',
  },
  contagioso: {
    name: 'Contagious',
    text: 'Transfer all of your curses to another player.',
  },
  pocima_normalidad: {
    name: 'Purity Potion',
    text: 'Choose any player: they lose all blessings and curses.',
  },
  regalo_del_cielo: {
    name: 'Gift from Above',
    text: 'Draw 2 cards.',
  },
  fijado: {
    name: 'Marked',
    text: 'Everyone must target you with their attacks if able. Place on any player.',
    effect: 'Everyone must target you with their attacks if able.',
  },
  relegado: {
    name: 'Outcast',
    text: 'You are far from everyone. Replaces Neighbor. Place on any player.',
    effect: 'You are far from everyone. Replaces Neighbor.',
  },
  vecino: {
    name: 'Neighbor',
    text: 'You are near to everyone. Replaces Outcast. Place on any player.',
    effect: 'You are near to everyone. Replaces Outcast.',
  },
  debilucho: {
    name: 'Weakling',
    text: 'Whenever your attack is blocked, lose 1 HP. Place on any player.',
    effect: 'Whenever your attack is blocked, lose 1 HP.',
  },
  super_fuerte: {
    name: 'Super Strong',
    text: 'Your attacks deal +1 damage. Self only.',
    effect: 'Your attacks deal +1 damage.',
  },
  rompe_escudos: {
    name: 'Shieldbreaker',
    text: 'Your attacks cannot be blocked (still dodgeable). Self only.',
    effect: 'Your attacks cannot be blocked (still dodgeable).',
  },
  kamikaze: {
    name: 'Kamikaze',
    text: 'Whenever you lose HP, all other players lose 1 HP. Self only.',
    effect: 'Whenever you lose HP, all other players lose 1 HP.',
  },
  oculta: {
    name: 'Hidden card',
    text: '',
  },
};

export function cardName(defId: string, lang: Lang): string {
  if (lang === 'en' && CARDS_EN[defId]) return CARDS_EN[defId].name;
  return getCardDef(defId).name;
}

export function cardText(defId: string, lang: Lang): string {
  if (lang === 'en' && CARDS_EN[defId]) return CARDS_EN[defId].text;
  return getCardDef(defId).text;
}

export function cardEffect(defId: string, lang: Lang): string {
  if (lang === 'en' && CARDS_EN[defId]) return CARDS_EN[defId].effect ?? CARDS_EN[defId].text;
  const d = getCardDef(defId);
  return d.effect ?? d.text;
}

export function proxLabel(prox: Proximity, lang: Lang): string {
  if (lang === 'en') return prox === 'cercano' ? 'near' : 'far';
  return prox;
}

export function attackLabel(label: string, lang: Lang): string {
  if (lang !== 'en') return label;
  const map: Record<string, string> = {
    Ataque: 'Attack',
    Contraataque: 'Counterattack',
    'Escudo Rebote': 'Ricochet Shield',
  };
  return map[label] ?? label;
}

// ------------------------------------------------------------------ traducciones de crónica y textos del motor

const SONG_EN: Record<string, string> = {
  'Giga de taberna': 'Tavern Jig',
  'Marcha del duelo': 'Duel March',
  'Vals de la jarra': 'Tankard Waltz',
};

export function songName(name: string, lang: Lang): string {
  return lang === 'en' ? (SONG_EN[name] ?? name) : name;
}

const NAME_REPLACEMENTS: [RegExp, string][] = [
  [/\bArmadura de Latón\b/g, 'Brass Armor'],
  [/\bArmadura de Acero\b/g, 'Steel Armor'],
  [/\bArmadura Mágica\b/g, 'Magic Armor'],
  [/\bEscudo Rebote\b/g, 'Ricochet Shield'],
  [/\bContraataque\b/g, 'Counterattack'],
  [/\bRompe Escudos\b/g, 'Shieldbreaker'],
  [/\bSuper Fuerte\b/g, 'Super Strong'],
  [/\bRegalo del Cielo\b/g, 'Gift from Above'],
  [/\bPócima de Normalidad\b/g, 'Purity Potion'],
  [/\bPócima Curativa\b/g, 'Healing Potion'],
  [/\bElixir de Vida\b/g, 'Elixir of Life'],
  [/\bTrueque o Robo\b/g, 'Swap or Steal'],
  [/\bSin Camiseta\b/g, 'Shirtless'],
  [/\bDeterminación\b/g, 'Resolve'],
  [/\bFrancotirador\b/g, 'Sniper'],
  [/\bBrincón\b/g, 'Double Strike'],
  [/\bDesarmado\b/g, 'Disarmed'],
  [/\bRotación\b/g, 'Rotation'],
  [/\bReajuste\b/g, 'Reset'],
  [/\bDecidido\b/g, 'Decisive'],
  [/\bPiedras\b/g, 'Stones'],
  [/\bContagioso\b/g, 'Contagious'],
  [/\bFijado\b/g, 'Marked'],
  [/\bRelegado\b/g, 'Outcast'],
  [/\bVecino\b/g, 'Neighbor'],
  [/\bDebilucho\b/g, 'Weakling'],
  [/\bEscudo\b/g, 'Shield'],
  [/\bEsquiva\b/g, 'Dodge'],
  [/\bEspada\b/g, 'Sword'],
  [/\bDaga\b/g, 'Dagger'],
  [/\bArco\b/g, 'Bow'],
  [/\bHacha\b/g, 'Axe'],
  [/\bMangual\b/g, 'Flail'],
  [/\bGarrote\b/g, 'Club'],
  [/\bPuños\b/g, 'Fists'],
  [/\bCofre\b/g, 'Chest'],
  [/\bPostrado\b/g, 'Prostrated'],
  [/\bPV\b/g, 'HP'],
  [/\bPA\b/g, 'AP'],
];

function replaceTerms(text: string): string {
  let out = text;
  for (const [re, rep] of NAME_REPLACEMENTS) out = out.replace(re, rep);
  return out;
}

/** Traduce entradas de la Crónica producidas por el motor cuando el idioma es inglés. */
export function translateLog(text: string, lang: Lang): string {
  if (lang !== 'en') return text;
  let t = text;
  const rules: [RegExp, string][] = [
    // Online (van primero: "lo juega" chocaría con la regla de jugar carta).
    [/^(.+) se desconectó: lo juega un bot\.$/, '$1 disconnected: a bot plays for them.'],
    [/^(.+) volvió a la mesa\.$/, '$1 is back at the table.'],
    [/^(.+) entra a la mesa en lugar de (.+)\.$/, '$1 joins the table in place of $2.'],
    [/^Empieza la partida \((\d+) jugadores, semilla (\d+)\)\.$/, 'Match started ($1 players, seed $2).'],
    [/^— Turno (\d+): (.+) —$/, '— Turn $1: $2 —'],
    [/^(.+) está Postrado y pierde el turno\.$/, '$1 is Prostrated and loses their turn.'],
    [/^(.+) lanza el dado y saca (.+) \(ya la tenía\)\.$/, '$1 rolls the die and gets $2 (already had it).'],
    [/^(.+) lanza el dado y le roba (.+) a (.+)\.$/, '$1 rolls the die and steals $2 from $3.'],
    [/^(.+) lanza el dado y equipa (.+)\.$/, '$1 rolls the die and equips $2.'],
    [/^(.+) elige (.+) del Cofre \(temporal\)\.$/, '$1 picks $2 from the Chest (temporary).'],
    [/^(.+) elige (.+) del Cofre\.$/, '$1 picks $2 from the Chest.'],
    [/^(.+) recupera (.+) del descarte\.$/, '$1 recovers $2 from the discard pile.'],
    [/^(.+) devuelve su (.+) temporal al Cofre\.$/, '$1 returns their temporary $2 to the Chest.'],
    [/^(.+) juega (.+)\.$/, '$1 plays $2.'],
    [/^(.+) ataca a (.+) con (.+) \((cercano|lejano), (\d+) daño\)\.$/, '$1 attacks $2 with $3 ($4, $5 dmg).'],
    [/^(.+) usa (.+) y bloquea el ataque\.$/, '$1 uses $2 and blocks the attack.'],
    [/^(.+) usa (.+) y esquiva el ataque\.$/, '$1 uses $2 and dodges the attack.'],
    [/^(.+) redirige el golpe a (.+)\.$/, '$1 redirects the hit to $2.'],
    [/^(.+) pierde la Daga por usar Escudo\.$/, '$1 loses the Dagger from using a Shield.'],
    [/^(.+) sufre 1 PV por Debilucho\.$/, '$1 loses 1 HP from Weakling.'],
    [/^(.+) recibe (\d+) de daño \((.+?): (\d+)→(\d+) PV\)\.$/, '$1 takes $2 damage ($3: $4→$5 HP).'],
    [/^(.+) pierde (\d+) PV \((.+?): (\d+)→(\d+) PV\)\.$/, '$1 loses $2 HP ($3: $4→$5 HP).'],
    [/^La armadura de (.+) absorbe (\d+) \((\d+)→(\d+) PA\)\.$/, "$1's armor absorbs $2 ($3→$4 AP)."],
    [/^La armadura de (.+) se rompe\.$/, "$1's armor breaks."],
    [/^(.+) se equipa (.+) \((\d+) PA\)\.$/, '$1 equips $2 ($3 AP).'],
    [/^(.+) se cura (\d+) PV \((\d+)→(\d+)\)\.$/, '$1 heals $2 HP ($3→$4).'],
    [/^(.+) ya tenía (\d+) PV o más\.$/, '$1 already had $2 HP or more.'],
    [/^(.+) roba (\d+) carta\(s\)\.$/, '$1 draws $2 card(s).'],
    [/^(.+) roba 1 carta por Garrote\.$/, '$1 draws 1 card from Club.'],
    [/^(.+) queda Postrado tras atacar con Hacha\.$/, '$1 is Prostrated after attacking with Axe.'],
    [/^(.+) queda desarmado\.$/, '$1 is disarmed.'],
    [/^(.+) ya estaba desarmado\.$/, '$1 was already unarmed.'],
    [/^(.+) le roba 1 carta de la mano a (.+)\.$/, '$1 steals 1 card from $2\'s hand.'],
    [/^(.+) y (.+) intercambian armas\.$/, '$1 and $2 swap weapons.'],
    [/^Todas las armas rotan al siguiente jugador\.$/, 'All weapons rotate to the next player.'],
    [/^Quedan desarmados: (.+)\.$/, 'Disarmed: $1.'],
    [/^Nadie queda desarmado\.$/, 'No one is disarmed.'],
    [/^Descartan 1 carta al azar: (.+)\.$/, 'Discarded 1 random card: $1.'],
    [/^Se destruyen (\d+) armaduras\.$/, '$1 armor(s) destroyed.'],
    [/^No había armaduras\.$/, 'There were no armors.'],
    [/^(.+) contagia (\d+) maldición\(es\) a (.+)\.$/, '$1 spreads $2 curse(s) to $3.'],
    [/^No tenía maldiciones\.$/, 'Had no curses.'],
    [/^(.+) vuelve a la normalidad\.$/, '$1 returns to normal.'],
    [/^(.+) recibe la maldición (.+)\.$/, '$1 receives the curse $2.'],
    [/^(.+) recibe la bendición (.+)\.$/, '$1 receives the blessing $2.'],
    [/^(.+) prepara Determinación \(\+2 daño en su siguiente ataque\)\.$/, '$1 prepares Resolve (+2 damage on next attack).'],
    [/^(.+) apunta como Francotirador \(×2 en su siguiente ataque lejano\)\.$/, '$1 aims as Sniper (×2 on next far attack).'],
    [/^(.+) podrá realizar 2 ataques este turno\.$/, '$1 may make 2 attacks this turn.'],
    [/^(.+) descarta (\d+) carta\(s\)\.$/, '$1 discards $2 card(s).'],
    [/^(.+) queda eliminado\.$/, '$1 is eliminated.'],
    [/^Se baraja el descarte para formar nuevo mazo\.$/, 'Discard pile shuffled into a new deck.'],
    [/^(.+) gana la partida\.$/, '$1 wins the match.'],
    [/^Empate: todos cayeron a la vez\.$/, 'Draw: everyone fell at once.'],
    [/^Límite de turnos alcanzado\.$/, 'Turn limit reached.'],
  ];
  for (const [re, rep] of rules) {
    if (re.test(t)) {
      t = t.replace(re, rep);
      break;
    }
  }
  t = t.replace(/\bcercano\b/g, 'near').replace(/\blejano\b/g, 'far');
  return replaceTerms(t);
}

export function translateReason(reason: string, lang: Lang): string {
  return translateLog(reason, lang);
}

export function translateError(msg: string, lang: Lang): string {
  if (lang !== 'en') return msg;
  const map: Record<string, string> = {
    'La partida terminó.': 'The match has ended.',
    'No hay nada que decidir ahora.': 'Nothing to decide right now.',
    'No estás en la Fase Arma.': 'Not in the Weapon Phase.',
    'No estás en la Fase Jugar.': 'Not in the Play Phase.',
    'Esa carta no está en tu mano.': 'That card is not in your hand.',
    'No tienes que elegir un arma.': 'You do not need to pick a weapon.',
    'Esa arma no está en el Cofre.': 'That weapon is not in the Chest.',
    'No tienes que elegir una carta del descarte.': 'You do not need to pick a discard card.',
    'Esa carta no está disponible en el descarte.': 'That card is not available in the discard pile.',
    'No estás en la Fase Atacar.': 'Not in the Attack Phase.',
    'Ese objetivo no es válido.': 'Invalid target.',
    'Las defensas solo se juegan para responder a un ataque.': 'Defense cards can only be played when attacked.',
    'Las defensas se juegan cuando te atacan.': 'Defense cards are played when you are attacked.',
    'Esa carta no sirve contra este ataque.': 'That card cannot defend against this attack.',
    'Esta carta no se puede jugar.': 'This card cannot be played.',
    'Esta carta no lleva objetivo.': 'This card takes no target.',
    'Elige 1 objetivo.': 'Choose 1 target.',
    'La partida aún no empieza.': 'The match has not started yet.',
    'La sala está llena (máximo 6 jugadores).': 'The room is full (max 6 players).',
    'La partida ya empezó. Pídele al anfitrión una revancha.': 'The match already started. Ask the host for a rematch.',
    'Se cortó la conexión con el anfitrión.': 'Lost connection to the host.',
    'No pude volver a conectar con el anfitrión.': 'Could not reconnect to the host.',
    'No pude conectar con el anfitrión. Revisa el link e intenta de nuevo.': 'Could not reach the host. Check the link and try again.',
    'El anfitrión cerró la sala.': 'The host closed the room.',
    'El anfitrión dejó de responder. Si vuelve a abrir la sala, entra de nuevo con el mismo nombre.':
      'The host stopped responding. Rejoin with the same name if they reopen the room.',
  };
  if (map[msg]) return map[msg];
  const taken = /^Ya hay alguien llamado (.+) en la mesa\./.exec(msg);
  if (taken) return `Someone named ${taken[1]} is already at the table. If that's you, wait a few seconds and retry; otherwise use another name.`;
  if (msg.startsWith('No puedes jugar ')) return replaceTerms(msg.replace('No puedes jugar ', 'You cannot play ').replace(' ahora.', ' right now.'));
  if (msg.endsWith(' no tiene objetivos válidos.')) return replaceTerms(msg.replace(' no tiene objetivos válidos.', ' has no valid targets.'));
  if (msg.endsWith(' no tiene objetivos válidos ahora.'))
    return replaceTerms(msg.replace(' no tiene objetivos válidos ahora.', ' has no valid targets right now.'));
  return replaceTerms(msg);
}

// ------------------------------------------------------------------ textos generales de UI

export const T = {
  es: {
    gameTitle: 'DESARMADO',
    setupSub: 'Riña de taberna para 2 a 6. Último en pie gana.',
    fighters: 'Luchadores',
    human: 'Humano',
    bot: 'Bot',
    seatNameAria: (n: number) => `Nombre del asiento ${n}`,
    setupHint: 'Las posiciones en la mesa se sortean al azar. Varios humanos comparten pantalla.',
    deck: 'Baraja',
    deckAria: 'Baraja para jugar',
    standard: 'Estándar',
    cards: (n: number) => (n === 1 ? 'carta' : 'cartas'),
    customize: 'Personalizar',
    deckTooSmall: (total: number, min: number, count: number) =>
      `Esta baraja solo tiene ${total} cartas; necesitas al menos ${min} para ${count} luchadores.`,
    pace: 'Ritmo',
    cinematic: 'Cinemático',
    cineShort: 'Cine',
    fast: 'Rápido',
    devMode: 'Modo dev (dar cartas, fijar PV, deshacer)',
    seedPlaceholder: 'Semilla (opcional)',
    seedAria: 'Semilla',
    playLocal: '¡A la riña!',
    playLocalSub: 'en esta pantalla',
    playOnline: 'Jugar online',
    playOnlineSub: 'crea una sala y comparte el link',
    compendium: 'Compendio de cartas',
    howToPlay: 'Cómo jugar',
    viewArt: 'Ver arte',
    copyright: '© 2026 Ludika · Todos los derechos reservados',
    followUs: 'Síguenos',
    hostDefault: 'Anfitrión',
    playerDefault: (n: number) => `Jugador ${n}`,
    guestDefault: 'Invitado',

    // Menú (la mano de inicio) y "Ajustar"
    menuHandAria: 'Menú principal',
    menuFighters: (n: number) => `${n} luchadores`,
    menuAdjust: 'Ajustar',
    menuDeck: (n: number) => `Mazo de ${n} cartas`,
    menuPlayTag: 'Jugar ya',
    menuPlayText: (bots: number, humans: number) =>
      humans > 1 ? `${humans} jugadores comparten esta pantalla.` : bots === 1 ? 'Tú contra 1 bot, en esta pantalla.' : `Tú contra ${bots} bots, en esta pantalla.`,
    menuOnlineTag: 'Con amigos',
    menuOnlineText: 'Crea una sala y comparte el link.',
    menuLearnTag: 'Aprender',
    menuLearnText: 'Una partida guiada, paso a paso.',
    menuCardsTag: 'Cartas',
    menuCardsText: 'Todas las cartas y cuánto ganan.',
    menuArtTag: 'Galería',
    menuArtText: 'Luchadores, armas y naipes.',
    compendiumShort: 'Compendio',
    menuMusic: 'Música',
    menuMusicOn: 'Silenciar música',
    menuSfx: 'Efectos de sonido',
    prepTitle: 'Preparar la riña',

    // Lobby
    onlineRoom: 'Sala online',
    openingRoom: 'Abriendo la sala…',
    back: 'Volver',
    code: 'Código',
    shareLinkHint: 'Mándale este link a tus amigos. Al abrirlo entran directo a la sala.',
    roomLinkAria: 'Link de la sala',
    copied: '¡Copiado!',
    copyLink: 'Copiar link',
    copyLinkPrompt: 'Copia este link:',
    hostRole: 'Anfitrión',
    connected: 'Conectado',
    disconnected: 'Desconectado',
    waitingGuests: 'Esperando invitados… ',
    guestsInRoom: (n: number) => `${n} invitado(s) en la sala. `,
    botsFillSeats: 'Los asientos libres los juegan bots y las posiciones se sortean al empezar.',
    closeRoom: 'Cerrar sala',
    invitedTitle: 'Te invitaron a una riña',
    room: 'Sala',
    yourName: 'Tu nombre',
    namePlaceholder: 'Ej. Mario',
    join: 'Entrar',
    goMenu: 'Ir al menú',
    joiningRoom: 'Entrando a la sala…',
    waitingHost: (host: string) => `Estás dentro. Esperando a que ${host} empiece la partida.`,
    waitingNextMatch: (host: string) => `Hay una partida en curso sin asientos libres. Entras cuando ${host} pida la revancha.`,
    reconnecting: 'Se cortó la conexión. Volviendo a la mesa…',
    retry: 'Reintentar',
    changeName: 'Cambiar nombre',
    leave: 'Salir',

    // Gallery
    artTitle: 'Arte del juego',
    artSub: 'Cada sprite se dibuja como texto en src/ui/pixel/sprites.ts.',
    cardsHeading: 'Cartas',

    // Compendium
    compendiumTitle: 'Compendio de cartas',
    compendiumSub: (distinct: number, total: number, games: number, date: string) =>
      `${distinct} cartas distintas · ${total} en el mazo · ${games} partidas simuladas (${date})`,
    compendiumNoteA: '% de victorias',
    compendiumNoteB:
      ': de los jugadores (bots) que usaron la carta al menos una vez, cuántos ganaron. La rayita marca lo que se ganaría al azar. Casi todas superan el azar porque quien sobrevive más juega más cartas, así que compáralas entre ellas con la cifra ',
    compendiumNoteC: 'vs la carta promedio',
    strongest: 'Más fuertes',
    weakest: 'Más débiles',
    weaponsHeading: 'Armas',
    winnerHadWeapon: (p: string) => `El ganador la tenía en el ${p} de las partidas`,
    deckLabel: 'Baraja:',
    deckNamePlaceholder: 'Nombre para guardar…',
    deckNameAria: 'Nombre de la baraja',
    saveChanges: 'Guardar cambios',
    saveAsNew: 'Guardar como nueva',
    newDeck: 'Nueva',
    copyDeck: 'Copiar baraja',
    reset: 'Restablecer',
    delete: 'Eliminar',
    useToPlay: 'Usar para jugar',
    total: 'Total:',
    minCards: ' (mínimo 10 para jugar)',
    activeToPlay: '✓ Activa para jugar',
    filterAll: 'Todas',
    sortByType: 'Por tipo',
    sortByWins: 'Por victorias',
    noStatsYet: 'Sin datos todavía. Corre ',
    winRateOf: 'de victorias',
    vsAvgCard: 'vs la carta promedio',
    inDeckPlayed: (copies: number, plays: string) => `${copies} en el mazo · se juega ${plays} por partida`,
    savedDeckNotice: (name: string) => `Guardada "${name}" y activada para jugar.`,
    newDeckNotice: 'Nueva baraja lista: ajusta las cantidades y pulsa Guardar.',
    deletedDeckNotice: 'Baraja eliminada. Volviste a la baraja estándar.',
    copiedDeckNotice: 'Baraja copiada al portapapeles. Ya puedes pegarla en el chat.',
    copyTextPrompt: 'Copia este texto (Ctrl+C):',
    resetDeckNotice: 'Cantidades restablecidas a la baraja estándar.',
    activatedCustomNotice: 'Baraja activada para jugar.',
    activatedStdNotice: 'Baraja estándar activada para jugar.',
    defaultDeckPrefix: (n: number) => `Baraja ${n}`,
    customDeckFallback: 'Baraja personalizada',

    // GameScreen & components
    menu: 'Menú',
    turnN: (n: number) => `Turno ${n}`,
    turnSteps: 'Fases del turno',
    turnStart: 'Inicio',
    turnDie: 'Dado',
    turnDraw: 'Robo',
    turnCard: 'Carta',
    turnAttack: 'Ataque',
    turnDefense: 'Defensa',
    turnEnd: 'Cierre',
    roomCode: (code: string) => `Sala ${code}`,
    copyRoomLink: 'Copiar el link de la sala para invitar a alguien',
    paceGroupAria: 'Ritmo de animación',
    cineTitle: 'Animaciones completas',
    fastTitle: 'Animaciones cortas para probar rápido',
    musicOnTitle: (song: string) => `Música: ${song}. Clic para silenciar`,
    musicOffTitle: 'Activar música',
    sfxOnTitle: 'Silenciar efectos',
    sfxOffTitle: 'Activar efectos',
    skipHint: 'Espacio / toque: saltar animación',
    skipHintTouch: 'Toca para saltar la animación',
    chronicle: 'Crónica',
    close: 'Cerrar',
    weaponChest: 'Cofre de Armas',
    nearFar: 'cercano / lejano',
    weaponDie: 'Dado de Armas',
    deckPile: 'Mazo',
    discardPile: 'Descarte',
    openDiscard: (n: number) => `Ver descarte (${n})`,
    discardEmpty: 'El descarte está vacío.',
    discardOrder: 'De la carta más reciente a la más antigua.',
    turnFlag: 'Turno',
    decideFlag: 'Decide',
    outOfCombat: 'Fuera de combate',
    cardsInHand: 'Cartas en la mano',
    curses: 'Maldiciones',
    blessings: 'Bendiciones',
    none: 'Ninguna',
    prostrated: 'Postrado',
    prostratedTitle: 'Postrado: pierde su próximo turno',
    prostratedDesc: 'Pierde su próximo turno completo.',
    eliminated: 'Eliminado',
    nearToYou: 'Cercano a ti',
    farFromYou: 'Lejano de ti',
    handCardsCount: (n: number) => `${n} cartas en mano`,
    hpLabel: 'Vida',
    hpUnit: 'PV',
    apUnit: 'PA',
    weaponLabel: 'Arma',
    duelLabel: 'Duelo',
    duelLine: (mw: string, yours: number, tw: string, theirs: number) =>
      `Tu ${mw} le hace ${yours}. Su ${tw} te hace ${theirs}.`,
    noStatuses: 'Sin maldiciones ni bendiciones.',
    armorTitle: (name: string, pa: number, max: number) => `${name}: ${pa} de ${max} PA`,
    noCards: 'Sin cartas',
    tapForInfo: 'Toca para ver detalles',

    // FX & banners
    yourTurnFx: '¡Tu turno!',
    turnOfFx: (name: string) => `Turno de ${name}`,
    loseTurnFx: 'Pierde el turno',
    blockFx: '¡Bloqueo!',
    dodgeFx: '¡Esquiva!',
    alreadyHadFx: 'Ya la tenía',
    stolenFx: '¡Robada!',
    prostratedFx: '¡Postrado!',
    eliminatedFx: '¡Eliminado!',

    // Prompts & actions
    spectating: 'Quedaste fuera. Mirando la riña…',
    decidingDefense: (name: string) => `${name} decide si se defiende…`,
    turnOfBanner: (name: string) => `Turno de ${name}`,
    weaponPhaseBanner: 'Fase Arma: lanzar el dado es gratis en cada turno (opcional).',
    confirmPlayBanner: (name: string) => `¿Jugar ${name}? Toca la carta otra vez o "Jugar".`,
    pickTargetBanner: (name: string) => `${name}: elige a quién.`,
    playPhaseCanAttack: 'Fase Jugar: elige 1 carta, o pasa a la Fase de Ataque.',
    playPhaseNoAttack: 'Fase Jugar: elige 1 carta, o termina el turno.',
    chooseWeaponTempBanner: 'Decidido: elige un arma del Cofre para usar hasta el final del turno.',
    chooseWeaponPermBanner: 'Reajuste: elige un arma del Cofre para equiparte.',
    chooseDiscardBanner: 'Decidido: elige 1 carta del descarte para agregarla a tu mano.',
    chooseWeaponTempTitle: 'Decidido — elige un arma del Cofre',
    chooseWeaponPermTitle: 'Reajuste — elige un arma del Cofre',
    chooseDiscardTitle: 'Decidido — elige 1 carta del descarte',
    bonusDmgShort: (n: number) => `+${n} daño`,
    sniperShort: '×2 lejano',
    attackPhaseMulti: (rem: number, note: string) =>
      `Fase de Ataque (${rem} ataques)${note}: elige un rival para atacar, o termina el turno.`,
    attackPhaseSingle: (note: string) => `Fase de Ataque${note}: elige un rival para atacar, o termina el turno.`,
    discardBanner: (n: number) => `Tienes más de 7 cartas: descarta ${n}.`,
    reboundBanner: 'Escudo Rebote: elige a quién le rebota el golpe.',
    attacksYou: (name: string) => `${name} te ataca`,
    damageAmt: (n: number) => `${n} de daño`,
    afterArmor: (n: number) => ` (${n} tras tu armadura)`,
    flailNote: 'Mangual: Escudo y Escudo Rebote no sirven',
    shieldbreakerNote: 'Rompe Escudos: solo puedes esquivar',
    ignoresArmorNote: 'Garrote: ignora tu armadura',
    defendHintHas: 'Toca una defensa que brille, o recibe el golpe.',
    defendHintNone: 'No tienes defensas que sirvan.',
    rollDie: 'Lanzar dado',
    free: 'gratis',
    skipRoll: 'No lanzar',
    playCardBtn: (name: string) => `Jugar ${name}`,
    cancel: 'Cancelar',
    goToAttack: 'Pasar a atacar',
    endTurn: 'Terminar turno',
    takeHit: 'Recibir golpe',
    discardBtn: (cur: number, max: number) => `Descartar (${cur}/${max})`,

    // Overlays
    passScreenHint: 'Pásale la pantalla. Los demás, no miren.',
    seeMyHand: 'Ver mi mano',
    reconnectingTitle: 'Reconectando',
    disconnectedTitle: 'Sin conexión',
    disconnectedDefault: 'Se cortó la conexión con el anfitrión.',
    winsTitle: (name: string) => `¡${name} gana!`,
    drawTitle: 'Empate',
    turnsCount: (n: number) => `${n} turnos`,
    waitingRematch: 'Esperando a que el anfitrión pida la revancha…',
    rematch: 'Revancha',

    // DevPanel
    dev: 'Dev',
    devTitle: 'Modo dev',
    undo: 'Deshacer',
    undoTitle: 'Volver a antes de tu última jugada',
    player: 'Jugador',
    giveCard: 'Dar carta',
    applyEffect: 'Aplicar efecto',
    setHp: 'Fijar PV',
    giveWeapon: 'Dar arma',
    revealHands: 'Ver manos de todos',
    seedLabel: (n: number) => `semilla ${n}`,

    // Guía rápida (?) y Tutorial interactivo
    helpBtnTitle: 'Guía rápida de reglas, armas y cartas (?)',
    helpTitle: 'Guía rápida',
    helpGoalTitle: 'Objetivo y Proximidad (Cercano / Lejano)',
    helpGoalBody: 'Todos empiezan con 10 PV, 5 cartas y Puños. Gana el último luchador en pie.',
    helpNearDesc: 'Los 2 rivales sentados inmediatamente a tu izquierda y a tu derecha (contando solo a los vivos).',
    helpFarDesc: 'Todos los demás rivales (los de enfrente en el círculo).',
    helpProxExtra1: 'Con 2 o 3 jugadores todos son cercanos (no existen lejanos).',
    helpProxExtra2: 'La distancia es mutua y se recalcula sola cuando alguien queda eliminado: el círculo se cierra.',
    helpProxExtra3: 'Maldiciones que la cambian: Relegado (lejano para todos) y Vecino (cercano para todos).',
    helpTurnTitle: 'Tu turno, paso a paso',
    helpStep1Title: '1. Dado de Armas (gratis y opcional)',
    helpStep1Desc: 'Equipas el arma del Cofre o se la robas a quien la tenga.',
    helpStep2Title: '2. Robar 1 carta',
    helpStep2Desc: 'Ocurre automáticamente tras la fase de dado.',
    helpStep3Title: '3. Jugar 1 carta (opcional)',
    helpStep3Desc: 'Cualquier tipo excepto Defensa (Armadura, Maldición y Bendición cuentan como tu carta del turno).',
    helpStep4Title: '4. Atacar (opcional)',
    helpStep4Desc: 'Un golpe con tu arma (o Puños). Al cerrar turno guardas máximo 7 cartas.',
    helpWeaponsTitle: 'Armas: daño Cercano / Lejano',
    helpWeaponsIntro: 'Cada arma muestra dos números: el primero (verde) es el daño a un rival Cercano y el segundo (celeste) a un rival Lejano.',
    helpWhereTitle: '¿Dónde ver el daño y las armas en pantalla?',
    helpWhere1: 'Cofre de Armas (centro de la mesa): debajo de cada arma sale su Cercano/Lejano; pasa el mouse para leer su efecto.',
    helpWhere2: 'Tu tablero y cada rival: junto al arma aparece su Cercano/Lejano actual.',
    helpWhere3: 'Detalle de rival: pasa el mouse sobre cualquier rival (o tócalo en móvil) para ver el cálculo exacto del duelo a esa distancia.',
    helpCombatTitle: 'Los 7 tipos de carta',
    helpTypesIntro: 'Cada tipo tiene su propio color de borde para reconocerlo al instante en tu mano:',
    helpTypeDesc: {
      astucia: 'En tu turno · Potencia tus ataques de ese turno (+2 daño con Determinación, ×2 lejano con Francotirador o 2 ataques con Brincón).',
      defensa: 'Solo al recibir un ataque (incluso fuera de tu turno) · Bloquear (Escudo, Rebote, Contraataque) o Esquivar (Esquiva sirve incluso contra Mangual y Rompe Escudos).',
      evento: 'En tu turno · Cambia armas o armaduras de la mesa (Desarmado, Trueque, Rotación, Reajuste, Sin Camiseta, Decidido).',
      armadura: 'En tu turno · Equipa PA (+2, +3 o +5) que absorben daño antes que tus PV; al llegar a 0 se rompe. Solo 1 equipada a la vez.',
      misterio: 'En tu turno · Efectos instantáneos: curar PV (Pócima Curativa, Elixir), robar cartas (Regalo del Cielo), daño directo imparable (Piedras) o limpiar/pasar estados.',
      maldicion: 'En tu turno · Se pone a cualquier jugador (aparece a la izquierda del tablero) y permanece perjudicándolo (Fijado, Relegado, Vecino, Debilucho).',
      bendicion: 'En tu turno · Solo para ti (aparece a la derecha de tu tablero) y permanece dándote ventaja (Super Fuerte, Rompe Escudos, Kamikaze).',
    },
    helpBlockVsDodge: 'Bloquear (Escudo, Rebote, Contraataque) vs Esquivar (Esquiva): Esquiva anula el daño incluso contra Mangual o Rompe Escudos y no activa Debilucho.',
    helpArmorRule: 'Armadura: absorbe daño antes que tus PV y se destruye al llegar a 0 PA. Solo puedes tener 1 equipada.',
    helpStatusesRule: 'Maldiciones van a la izquierda de tu tablero (se ponen a cualquiera); Bendiciones a la derecha (solo a ti).',

    tutBadge: 'CÓMO JUGAR',
    tutExit: 'Salir',
    tutPrev: '← Anterior',
    tutNext: 'Siguiente →',
    tutSkipToPractice: 'Saltar a la práctica',
    tutStartBtn: '¡Practicar un turno real! →',
    tutOpenHelp: 'Ver guía rápida (?)',
    tutDoneBtn: '¡Listo! Volver al menú',
    tutTabProx: '1. Cercano y Lejano',
    tutTabWeapons: '2. Armas y daño',
    tutTabCards: '3. Tipos de carta',
    tutIntroTitle: 'Cómo funciona Cercano y Lejano',
    tutWeaponsTitle: 'Daño de armas y dónde verlo',
    tutCardsTitle: 'Para qué sirve cada tipo de carta',
    tutStep1Title: 'Práctica 1/5 · Lanza el Dado de Armas',
    tutStep1Body: 'Al inicio de cada turno puedes lanzar el dado gratis. Si el arma está en el Cofre, la equipas; si la tiene otro, se la robas. Pulsa «Lanzar dado».',
    tutStep2Title: 'Práctica 2/5 · Juega 1 carta (Astucia)',
    tutStep2Body: 'Robaste 1 carta automáticamente. Las cartas jugables brillan en verde: prueba «Determinación» (Astucia) para sumar +2 de daño a tu próximo ataque.',
    tutStep3Title: 'Práctica 3/5 · Ataca según la distancia',
    tutStep3Body: 'Tu Espada hace 3 de daño a un CERCANO (+2 si jugaste Determinación), pero 0 a un LEJANO (como Arquera). Haz clic en Bardo o Caballero (CERCANO).',
    tutWaitTitle: 'Práctica 4/5 · ¡Atento al rival!',
    tutWaitBody: 'Es el turno de Bardo y viene a atacarte con su Daga (2/3). Prepárate para defenderte…',
    tutStep4Title: 'Práctica 4/5 · Defiéndete (Defensa)',
    tutStep4Body: 'Las cartas de Defensa (borde azul) solo se juegan cuando te atacan, incluso fuera de tu turno. Haz clic en «Escudo» o «Esquiva» para frenar el golpe.',
    tutDoneTitle: 'Práctica 5/5 · ¡Ya sabes jugar!',
    tutDoneBody: 'Recuerda: Maldiciones van a la izquierda, Bendiciones a la derecha y al terminar tu turno guardas máximo 7 cartas. Cuando quieras consultar armas o tipos de carta en vivo, pulsa «?» arriba a la derecha.',
  },

  en: {
    gameTitle: 'DISARMED',
    setupSub: 'Tavern brawl for 2 to 6. Last one standing wins.',
    fighters: 'Fighters',
    human: 'Human',
    bot: 'Bot',
    seatNameAria: (n: number) => `Seat ${n} name`,
    setupHint: 'Table positions are randomized at start. Multiple humans share the screen.',
    deck: 'Deck',
    deckAria: 'Deck to play',
    standard: 'Standard',
    cards: (n: number) => (n === 1 ? 'card' : 'cards'),
    customize: 'Customize',
    deckTooSmall: (total: number, min: number, count: number) =>
      `This deck only has ${total} cards; you need at least ${min} for ${count} fighters.`,
    pace: 'Pace',
    cinematic: 'Cinematic',
    cineShort: 'Cine',
    fast: 'Fast',
    devMode: 'Dev mode (give cards, set HP, undo)',
    seedPlaceholder: 'Seed (optional)',
    seedAria: 'Seed',
    playLocal: 'Start Brawl!',
    playLocalSub: 'on this device',
    playOnline: 'Play Online',
    playOnlineSub: 'create a room & share link',
    compendium: 'Card Compendium',
    howToPlay: 'How to Play',
    viewArt: 'Pixel Art',
    copyright: '© 2026 Ludika · All rights reserved',
    followUs: 'Follow us',
    hostDefault: 'Host',
    playerDefault: (n: number) => `Player ${n}`,
    guestDefault: 'Guest',

    // Menu (the opening hand) and "Adjust"
    menuHandAria: 'Main menu',
    menuFighters: (n: number) => `${n} fighters`,
    menuAdjust: 'Adjust',
    menuDeck: (n: number) => `Deck of ${n} cards`,
    menuPlayTag: 'Play now',
    menuPlayText: (bots: number, humans: number) =>
      humans > 1 ? `${humans} players share this screen.` : bots === 1 ? 'You against 1 bot, on this screen.' : `You against ${bots} bots, on this screen.`,
    menuOnlineTag: 'With friends',
    menuOnlineText: 'Open a room and share the link.',
    menuLearnTag: 'Learn',
    menuLearnText: 'A guided game, step by step.',
    menuCardsTag: 'Cards',
    menuCardsText: 'Every card and how often it wins.',
    menuArtTag: 'Gallery',
    menuArtText: 'Fighters, weapons and cards.',
    compendiumShort: 'Compendium',
    menuMusic: 'Music',
    menuMusicOn: 'Mute music',
    menuSfx: 'Sound effects',
    prepTitle: 'Set up the brawl',

    // Lobby
    onlineRoom: 'Online Room',
    openingRoom: 'Opening room…',
    back: 'Back',
    code: 'Code',
    shareLinkHint: 'Send this link to your friends. Opening it joins the room directly.',
    roomLinkAria: 'Room link',
    copied: 'Copied!',
    copyLink: 'Copy link',
    copyLinkPrompt: 'Copy this link:',
    hostRole: 'Host',
    connected: 'Connected',
    disconnected: 'Disconnected',
    waitingGuests: 'Waiting for guests… ',
    guestsInRoom: (n: number) => `${n} guest(s) in the room. `,
    botsFillSeats: 'Empty seats are played by bots and positions are randomized at start.',
    closeRoom: 'Close room',
    invitedTitle: "You're invited to a brawl",
    room: 'Room',
    yourName: 'Your name',
    namePlaceholder: 'e.g. Mario',
    join: 'Join',
    goMenu: 'Main menu',
    joiningRoom: 'Joining room…',
    waitingHost: (host: string) => `You're in! Waiting for ${host} to start the match.`,
    waitingNextMatch: (host: string) => `A match is in progress with no free seats. You'll join when ${host} starts a rematch.`,
    reconnecting: 'Connection lost. Getting back to the table…',
    retry: 'Retry',
    changeName: 'Change name',
    leave: 'Leave',

    // Gallery
    artTitle: 'Game Pixel Art',
    artSub: 'Every sprite is drawn as text in src/ui/pixel/sprites.ts.',
    cardsHeading: 'Cards',

    // Compendium
    compendiumTitle: 'Card Compendium',
    compendiumSub: (distinct: number, total: number, games: number, date: string) =>
      `${distinct} unique cards · ${total} in deck · ${games} simulated matches (${date})`,
    compendiumNoteA: 'Win %',
    compendiumNoteB:
      ': among bot players who used the card at least once, how many won. The tick marks random chance. Most exceed random chance because surviving longer lets you play more cards, so compare them using ',
    compendiumNoteC: 'vs average card',
    strongest: 'Strongest',
    weakest: 'Weakest',
    weaponsHeading: 'Weapons',
    winnerHadWeapon: (p: string) => `Held by the winner in ${p} of matches`,
    deckLabel: 'Deck:',
    deckNamePlaceholder: 'Name to save…',
    deckNameAria: 'Deck name',
    saveChanges: 'Save changes',
    saveAsNew: 'Save as new',
    newDeck: 'New',
    copyDeck: 'Copy deck',
    reset: 'Reset',
    delete: 'Delete',
    useToPlay: 'Use to play',
    total: 'Total:',
    minCards: ' (min 10 to play)',
    activeToPlay: '✓ Active deck',
    filterAll: 'All',
    sortByType: 'By type',
    sortByWins: 'By win rate',
    noStatsYet: 'No data yet. Run ',
    winRateOf: 'win rate',
    vsAvgCard: 'vs average card',
    inDeckPlayed: (copies: number, plays: string) => `${copies} in deck · played ${plays} per match`,
    savedDeckNotice: (name: string) => `Saved "${name}" and set as active.`,
    newDeckNotice: 'New deck ready: adjust quantities and click Save.',
    deletedDeckNotice: 'Deck deleted. Reverted to Standard deck.',
    copiedDeckNotice: 'Deck copied to clipboard. Ready to paste.',
    copyTextPrompt: 'Copy this text (Ctrl+C):',
    resetDeckNotice: 'Quantities reset to Standard deck.',
    activatedCustomNotice: 'Deck set as active.',
    activatedStdNotice: 'Standard deck set as active.',
    defaultDeckPrefix: (n: number) => `Deck ${n}`,
    customDeckFallback: 'Custom deck',

    // GameScreen & components
    menu: 'Menu',
    turnN: (n: number) => `Turn ${n}`,
    turnSteps: 'Turn phases',
    turnStart: 'Start',
    turnDie: 'Die',
    turnDraw: 'Draw',
    turnCard: 'Card',
    turnAttack: 'Attack',
    turnDefense: 'Defense',
    turnEnd: 'End',
    roomCode: (code: string) => `Room ${code}`,
    copyRoomLink: 'Copy the room link to invite someone',
    paceGroupAria: 'Animation pace',
    cineTitle: 'Full animations',
    fastTitle: 'Fast animations',
    musicOnTitle: (song: string) => `Music: ${song}. Click to mute`,
    musicOffTitle: 'Unmute music',
    sfxOnTitle: 'Mute sound effects',
    sfxOffTitle: 'Unmute sound effects',
    skipHint: 'Space / tap: skip animation',
    skipHintTouch: 'Tap to skip the animation',
    chronicle: 'Log',
    close: 'Close',
    weaponChest: 'Weapon Chest',
    nearFar: 'near / far',
    weaponDie: 'Weapon Die',
    deckPile: 'Deck',
    discardPile: 'Discard',
    openDiscard: (n: number) => `View discard pile (${n})`,
    discardEmpty: 'The discard pile is empty.',
    discardOrder: 'From newest to oldest.',
    turnFlag: 'Turn',
    decideFlag: 'Acting',
    outOfCombat: 'Eliminated',
    cardsInHand: 'Cards in hand',
    curses: 'Curses',
    blessings: 'Blessings',
    none: 'None',
    prostrated: 'Prostrated',
    prostratedTitle: 'Prostrated: skips next turn',
    prostratedDesc: 'Skips their entire next turn.',
    eliminated: 'Eliminated',
    nearToYou: 'Near to you',
    farFromYou: 'Far from you',
    handCardsCount: (n: number) => `${n} cards in hand`,
    hpLabel: 'Health',
    hpUnit: 'HP',
    apUnit: 'AP',
    weaponLabel: 'Weapon',
    duelLabel: 'Matchup',
    duelLine: (mw: string, yours: number, tw: string, theirs: number) =>
      `Your ${mw} deals ${yours}. Their ${tw} deals ${theirs}.`,
    noStatuses: 'No curses or blessings.',
    armorTitle: (name: string, pa: number, max: number) => `${name}: ${pa} of ${max} AP`,
    noCards: 'No cards',
    tapForInfo: 'Tap for details',

    // FX & banners
    yourTurnFx: 'Your Turn!',
    turnOfFx: (name: string) => `${name}'s Turn`,
    loseTurnFx: 'Skips turn',
    blockFx: 'Blocked!',
    dodgeFx: 'Dodged!',
    alreadyHadFx: 'Already had it',
    stolenFx: 'Stolen!',
    prostratedFx: 'Prostrated!',
    eliminatedFx: 'Eliminated!',

    // Prompts & actions
    spectating: "You're out. Watching the brawl…",
    decidingDefense: (name: string) => `${name} is deciding whether to defend…`,
    turnOfBanner: (name: string) => `${name}'s turn`,
    weaponPhaseBanner: 'Weapon Phase: rolling the die is free every turn (optional).',
    confirmPlayBanner: (name: string) => `Play ${name}? Tap the card again or "Play".`,
    pickTargetBanner: (name: string) => `${name}: choose a target.`,
    playPhaseCanAttack: 'Play Phase: choose 1 card, or move to Attack Phase.',
    playPhaseNoAttack: 'Play Phase: choose 1 card, or end your turn.',
    chooseWeaponTempBanner: 'Decisive: choose a weapon from the Chest until end of turn.',
    chooseWeaponPermBanner: 'Reset: choose a weapon from the Chest to equip.',
    chooseDiscardBanner: 'Decisive: choose 1 card from the discard pile to add to your hand.',
    chooseWeaponTempTitle: 'Decisive — choose a weapon from the Chest',
    chooseWeaponPermTitle: 'Reset — choose a weapon from the Chest',
    chooseDiscardTitle: 'Decisive — choose 1 card from the discard pile',
    bonusDmgShort: (n: number) => `+${n} dmg`,
    sniperShort: '×2 far',
    attackPhaseMulti: (rem: number, note: string) =>
      `Attack Phase (${rem} attacks)${note}: pick a rival to attack, or end turn.`,
    attackPhaseSingle: (note: string) => `Attack Phase${note}: pick a rival to attack, or end turn.`,
    discardBanner: (n: number) => `Over 7 cards: discard ${n}.`,
    reboundBanner: 'Ricochet Shield: choose who gets hit instead.',
    attacksYou: (name: string) => `${name} attacks you`,
    damageAmt: (n: number) => `${n} damage`,
    afterArmor: (n: number) => ` (${n} after armor)`,
    flailNote: 'Flail: Shield and Ricochet Shield cannot block it',
    shieldbreakerNote: 'Shieldbreaker: can only be dodged',
    ignoresArmorNote: 'Club: ignores your armor',
    defendHintHas: 'Tap a glowing defense card, or take the hit.',
    defendHintNone: 'You have no usable defense cards.',
    rollDie: 'Roll Die',
    free: 'free',
    skipRoll: 'Keep Weapon',
    playCardBtn: (name: string) => `Play ${name}`,
    cancel: 'Cancel',
    goToAttack: 'Go to Attack',
    endTurn: 'End Turn',
    takeHit: 'Take Hit',
    discardBtn: (cur: number, max: number) => `Discard (${cur}/${max})`,

    // Overlays
    passScreenHint: 'Pass the screen. Others, look away!',
    seeMyHand: 'Show my hand',
    reconnectingTitle: 'Reconnecting',
    disconnectedTitle: 'Disconnected',
    disconnectedDefault: 'Lost connection to the host.',
    winsTitle: (name: string) => `${name} wins!`,
    drawTitle: 'Draw',
    turnsCount: (n: number) => `${n} turns`,
    waitingRematch: 'Waiting for the host to start a rematch…',
    rematch: 'Rematch',

    // DevPanel
    dev: 'Dev',
    devTitle: 'Dev Mode',
    undo: 'Undo',
    undoTitle: 'Revert to before your last move',
    player: 'Player',
    giveCard: 'Give card',
    applyEffect: 'Apply effect',
    setHp: 'Set HP',
    giveWeapon: 'Give weapon',
    revealHands: 'Reveal all hands',
    seedLabel: (n: number) => `seed ${n}`,

    // Quick reference (?) & Interactive Tutorial
    helpBtnTitle: 'Quick rules, weapons & cards guide (?)',
    helpTitle: 'Quick Guide',
    helpGoalTitle: 'Goal & Proximity (Near / Far)',
    helpGoalBody: 'Everyone starts with 10 HP, 5 cards, and Fists. Last fighter standing wins.',
    helpNearDesc: 'The 2 rivals sitting immediately to your left and right (alive players only).',
    helpFarDesc: 'All other rivals seated across the table circle.',
    helpProxExtra1: 'With 2 or 3 players everyone is near (there are no far rivals).',
    helpProxExtra2: 'Distance is mutual and automatically recalculates whenever someone is eliminated: the circle closes.',
    helpProxExtra3: 'Curses that change it: Outcast (far from everyone) and Neighbor (near to everyone).',
    helpTurnTitle: 'Your turn, step by step',
    helpStep1Title: '1. Weapon Die (free & optional)',
    helpStep1Desc: 'Equip the weapon from the Chest, or steal it from whoever holds it.',
    helpStep2Title: '2. Draw 1 card',
    helpStep2Desc: 'Happens automatically after the die phase.',
    helpStep3Title: '3. Play 1 card (optional)',
    helpStep3Desc: 'Any type except Defense (Armor, Curses, and Blessings count as your card for the turn).',
    helpStep4Title: '4. Attack (optional)',
    helpStep4Desc: 'Strike with your weapon (or Fists). Max hand size at end of turn is 7.',
    helpWeaponsTitle: 'Weapons: Near / Far damage',
    helpWeaponsIntro: 'Every weapon shows two numbers: the first (green) is damage to a Near rival and the second (cyan) is damage to a Far rival.',
    helpWhereTitle: 'Where to see weapon damage on screen',
    helpWhere1: 'Weapon Chest (center of table): shows Near/Far below every weapon; hover to read its special effect.',
    helpWhere2: 'Your board & rival seats: every equipped weapon chip displays its Near/Far damage.',
    helpWhere3: 'Rival details: hover over any rival (or tap on mobile) to see the exact duel damage at your current distance.',
    helpCombatTitle: 'The 7 Card Types',
    helpTypesIntro: 'Each card type has its own border color so you can spot it in your hand right away:',
    helpTypeDesc: {
      astucia: 'Your turn · Boosts your attacks this turn (+2 damage with Resolve, ×2 far with Sniper, or 2 attacks with Double Strike).',
      defensa: 'Only when attacked (even outside your turn) · Block (Shield, Ricochet, Counterattack) or Dodge (Dodge works even against Flail and Shieldbreaker).',
      evento: 'Your turn · Disrupts weapons or armor on the table (Disarmed, Swap or Steal, Rotation, Reset, Shirtless, Decisive).',
      armadura: 'Your turn · Equips AP (+2, +3, or +5) that absorbs damage before HP; breaks at 0 AP. Max 1 armor at a time.',
      misterio: 'Your turn · Instant utility: heal HP (Healing Potion, Elixir), draw cards (Gift from Above), unstoppable direct damage (Stones), or move/clear statuses.',
      maldicion: 'Your turn · Placed on any player (shown on the left of their board) and stays active hurting them (Marked, Outcast, Neighbor, Weakling).',
      bendicion: 'Your turn · Self only (shown on the right of your board) and stays active empowering you (Super Strong, Shieldbreaker, Kamikaze).',
    },
    helpBlockVsDodge: 'Block (Shield, Ricochet, Counterattack) vs Dodge: Dodge negates damage even against Flail or Shieldbreaker and never triggers Weakling.',
    helpArmorRule: 'Armor absorbs damage before HP and breaks at 0 AP. You can only equip 1 armor at a time.',
    helpStatusesRule: 'Curses sit on the left of your board (playable on anyone); Blessings on the right (self only).',

    tutBadge: 'HOW TO PLAY',
    tutExit: 'Exit',
    tutPrev: '← Back',
    tutNext: 'Next →',
    tutSkipToPractice: 'Skip to practice',
    tutStartBtn: 'Practice a real turn! →',
    tutOpenHelp: 'Open quick guide (?)',
    tutDoneBtn: 'Got it! Back to menu',
    tutTabProx: '1. Near & Far',
    tutTabWeapons: '2. Weapons & Damage',
    tutTabCards: '3. Card Types',
    tutIntroTitle: 'How Near & Far Works',
    tutWeaponsTitle: 'Weapon Damage & Where to See It',
    tutCardsTitle: 'What Every Card Type Does',
    tutStep1Title: 'Practice 1/5 · Roll the Weapon Die',
    tutStep1Body: 'At the start of every turn you can roll for free. If the weapon is in the Chest you equip it; if a rival holds it, you steal it! Click "Roll die".',
    tutStep2Title: 'Practice 2/5 · Play 1 card (Cunning)',
    tutStep2Body: 'You automatically drew 1 card. Playable cards glow green: try "Resolve" (Cunning) for +2 damage on your next attack.',
    tutStep3Title: 'Practice 3/5 · Attack by distance',
    tutStep3Body: 'Your Sword deals 3 damage to a NEAR rival (+2 if you played Resolve), and 0 to a FAR rival (like Archer). Click Bard or Knight (NEAR).',
    tutWaitTitle: 'Practice 4/5 · Incoming attack!',
    tutWaitBody: 'It is Bard’s turn and they are attacking with Dagger (2/3). Get ready to defend…',
    tutStep4Title: 'Practice 4/5 · Defend (Defense)',
    tutStep4Body: 'Defense cards (blue border) are played when attacked, even outside your turn. Click "Shield" or "Dodge" to stop the hit.',
    tutDoneTitle: 'Practice 5/5 · Ready to brawl!',
    tutDoneBody: 'Remember: Curses sit on the left, Blessings on the right, and max hand size is 7 cards at end of turn. Tap "?" in the top-right anytime during a match to check weapons or card types.',
  },
} as const;

export function useT() {
  const lang = useLang();
  return { lang, t: T[lang] };
}
