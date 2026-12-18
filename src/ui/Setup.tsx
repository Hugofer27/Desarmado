import { useRef, useState, type CSSProperties } from 'react';
import pkg from '../../package.json';
import type { GameSetup } from '../engine';
import { audio } from './audio/audio';
import { characterOf, SEAT_COLORS } from './components';
import { Sprite } from './pixel/Sprite';
import { Scene } from './Scene';
import { countDeckTotal, defaultCounts, setActiveDeck, useDecks } from './decks';
import { enterGameScreen } from './fullscreen';
import { LangToggle, useT } from './i18n';
import { updateSettings, useSettings } from './settings';

export interface MatchConfig {
  id: number;
  setup: GameSetup;
  dev: boolean;
}

interface SeatForm {
  name: string;
  isBot: boolean;
}

const STORAGE_KEY = 'armas.setup.v2';

/** Redes sociales del proyecto, arriba a la derecha del inicio. Cada una usa el sprite de su mismo nombre. */
const SOCIAL_LINKS = [
  { sprite: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/ludikagt/' },
  { sprite: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597407489514' },
  { sprite: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@ludika.gt' },
];

function defaultSeats(): SeatForm[] {
  return [{ name: '', isBot: false }, ...Array.from({ length: 5 }, (_, i) => ({ name: `Bot ${i + 2}`, isBot: true }))];
}

function load(): { count: number; seats: SeatForm[]; dev: boolean } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* sin datos guardados */
  }
  // Quien llega por primera vez juega sin el modo dev; Hugo y Mario lo prenden en "Ajustar".
  return { count: 4, seats: defaultSeats(), dev: false };
}

/** Placa dorada con el nombre del juego, la misma del inicio y del menú. */
function HeroPlaque({ title }: { title: string }) {
  return (
    <div className="hero-plaque">
      <svg
        className="hero-plaque__svg"
        viewBox="0 0 180 54"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <defs>
          <pattern id="plaqueDither" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="4" height="4" fill="#3b151e" />
            <rect x="0" y="0" width="2" height="2" fill="#2e1018" />
            <rect x="2" y="2" width="2" height="2" fill="#2e1018" />
          </pattern>
        </defs>
        {/* Sombra dura pixelada */}
        <polygon
          transform="translate(0 2)"
          fill="rgba(0,0,0,0.45)"
          points="83,0 97,0 97,2 105,2 105,4 113,4 113,5 164,5 164,8 169,8 169,12 173,12 173,19 176,19 176,22 179,22 179,30 176,30 176,33 173,33 173,40 169,40 169,44 164,44 164,47 113,47 113,48 105,48 105,50 97,50 97,52 83,52 83,50 75,50 75,48 67,48 67,47 16,47 16,44 11,44 11,40 7,40 7,33 4,33 4,30 1,30 1,22 4,22 4,19 7,19 7,12 11,12 11,8 16,8 16,5 67,5 67,4 75,4 75,2 83,2"
        />
        {/* Contorno exterior */}
        <polygon
          fill="#120e1c"
          points="83,0 97,0 97,2 105,2 105,4 113,4 113,5 164,5 164,8 169,8 169,12 173,12 173,19 176,19 176,22 179,22 179,30 176,30 176,33 173,33 173,40 169,40 169,44 164,44 164,47 113,47 113,48 105,48 105,50 97,50 97,52 83,52 83,50 75,50 75,48 67,48 67,47 16,47 16,44 11,44 11,40 7,40 7,33 4,33 4,30 1,30 1,22 4,22 4,19 7,19 7,12 11,12 11,8 16,8 16,5 67,5 67,4 75,4 75,2 83,2"
        />
        {/* Marco dorado forjado (sombra bronce base) */}
        <polygon
          fill="#b07a1e"
          points="84,1 96,1 96,3 104,3 104,5 112,5 112,6 163,6 163,9 168,9 168,13 172,13 172,20 175,20 175,23 178,23 178,29 175,29 175,32 172,32 172,39 168,39 168,43 163,43 163,46 112,46 112,47 104,47 104,49 96,49 96,51 84,51 84,49 76,49 76,47 68,47 68,46 17,46 17,43 12,43 12,39 8,39 8,32 5,32 5,29 2,29 2,23 5,23 5,20 8,20 8,13 12,13 12,9 17,9 17,6 68,6 68,5 76,5 76,3 84,3"
        />
        {/* Cara principal dorada */}
        <polygon
          fill="#f2c94c"
          points="84,1 96,1 96,3 104,3 104,5 112,5 112,6 163,6 163,9 168,9 168,13 171,13 171,20 174,20 174,23 177,23 177,28 174,28 174,31 171,31 171,38 167,38 167,42 162,42 162,45 111,45 111,46 103,46 103,48 95,48 95,50 85,50 85,48 77,48 77,46 69,46 69,45 18,45 18,42 13,42 13,38 9,38 9,31 6,31 6,28 3,28 3,23 6,23 6,20 9,20 9,13 13,13 13,9 18,9 18,6 68,6 68,5 76,5 76,3 84,3"
        />
        {/* Brillo superior metálico */}
        <rect x="84" y="1" width="12" height="1" fill="#fbe28c" />
        <rect x="76" y="3" width="8" height="1" fill="#fbe28c" />
        <rect x="96" y="3" width="8" height="1" fill="#fbe28c" />
        <rect x="68" y="5" width="8" height="1" fill="#fbe28c" />
        <rect x="104" y="5" width="8" height="1" fill="#fbe28c" />
        <rect x="17" y="6" width="51" height="1" fill="#fbe28c" />
        <rect x="112" y="6" width="51" height="1" fill="#fbe28c" />
        <rect x="2" y="23" width="3" height="1" fill="#fbe28c" />
        <rect x="175" y="23" width="3" height="1" fill="#fbe28c" />
        {/* Canal oscuro interior */}
        <polygon
          fill="#120e1c"
          points="69,8 111,8 111,9 160,9 160,12 165,12 165,16 168,16 168,22 171,22 171,30 168,30 168,36 165,36 165,40 160,40 160,43 111,43 111,44 69,44 69,43 20,43 20,40 15,40 15,36 12,36 12,30 9,30 9,22 12,22 12,16 15,16 15,12 20,12 20,9 69,9"
        />
        {/* Campo carmesí heráldico tramado */}
        <polygon
          fill="url(#plaqueDither)"
          points="70,9 110,9 110,10 159,10 159,13 164,13 164,17 167,17 167,23 170,23 170,29 167,29 167,35 164,35 164,39 159,39 159,42 110,42 110,43 70,43 70,42 21,42 21,39 16,39 16,35 13,35 13,29 10,29 10,23 13,23 13,17 16,17 16,13 21,13 21,10 70,10"
        />
        {/* Borde interior grabado bronce y sombra superior */}
        <rect x="70" y="9" width="40" height="1" fill="#210910" />
        <rect x="21" y="10" width="49" height="1" fill="#210910" />
        <rect x="110" y="10" width="49" height="1" fill="#210910" />
        <rect x="22" y="11" width="136" height="1" fill="#7a4a2a" opacity="0.6" />
        <rect x="22" y="40" width="136" height="1" fill="#b07a1e" opacity="0.65" />
        {/* Gema rubí en la corona superior */}
        <rect x="87" y="2" width="6" height="5" fill="#120e1c" />
        <rect x="88" y="3" width="4" height="3" fill="#e04848" />
        <rect x="88" y="3" width="2" height="1" fill="#f6eedc" />
        <rect x="90" y="5" width="2" height="1" fill="#922637" />
        {/* Remache dorado en la punta inferior */}
        <rect x="88" y="45" width="4" height="4" fill="#120e1c" />
        <rect x="89" y="46" width="2" height="2" fill="#fbe28c" />
        <rect x="90" y="47" width="1" height="1" fill="#b07a1e" />
        {/* Remaches laterales en las alas */}
        <rect x="4" y="25" width="2" height="2" fill="#fbe28c" />
        <rect x="4" y="27" width="2" height="1" fill="#b07a1e" />
        <rect x="174" y="25" width="2" height="2" fill="#fbe28c" />
        <rect x="174" y="27" width="2" height="1" fill="#b07a1e" />
        {/* Remaches en las 4 esquinas escalonadas */}
        <rect x="15" y="10" width="2" height="2" fill="#fbe28c" />
        <rect x="163" y="10" width="2" height="2" fill="#fbe28c" />
        <rect x="15" y="40" width="2" height="2" fill="#fbe28c" />
        <rect x="163" y="40" width="2" height="2" fill="#fbe28c" />
      </svg>
      <h1 className="title hero-plaque__title">{title}</h1>
    </div>
  );
}

/** Los cinco naipes del menú, en el orden de la mano: el del centro es el que se juega. */
type MenuCardId = 'learn' | 'online' | 'play' | 'cards' | 'art';
const MENU_CARDS: { id: MenuCardId; type: string; sprite: string }[] = [
  { id: 'learn', type: 'bendicion', sprite: 'estrella' },
  { id: 'online', type: 'evento', sprite: 'trueque' },
  { id: 'play', type: 'ataque', sprite: 'espada' },
  { id: 'cards', type: 'misterio', sprite: 'pocima_normalidad' },
  { id: 'art', type: 'armadura', sprite: 'cine' },
];

export function Setup({
  onStart,
  onOnline,
  onTutorial,
  onGallery,
  onCompendium,
}: {
  onStart: (c: MatchConfig) => void;
  onOnline: (hostName: string, dev: boolean, deckCounts?: Record<string, number>) => void;
  onTutorial: () => void;
  onGallery: () => void;
  onCompendium: () => void;
}) {
  const saved = load();
  const settings = useSettings();
  const { t } = useT();
  const deckStore = useDecks();
  const menuRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<'menu' | 'prep'>('menu');
  const [count, setCount] = useState(saved.count);
  const [seats, setSeats] = useState<SeatForm[]>(saved.seats);
  const [dev, setDev] = useState(saved.dev);
  const [seed, setSeed] = useState('');

  const activeDeck = deckStore.decks.find((d) => d.id === deckStore.activeId) ?? null;
  const standardTotal = countDeckTotal(defaultCounts());
  const deckTotal = activeDeck ? countDeckTotal(activeDeck.counts) : standardTotal;
  const deckTooSmall = deckTotal < count * 5;
  const humans = seats.slice(0, count).filter((s) => !s.isBot).length;

  const tap = () => {
    audio.unlock();
    audio.play('click');
  };
  const update = (i: number, patch: Partial<SeatForm>) => setSeats((prev) => prev.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  const remember = () => localStorage.setItem(STORAGE_KEY, JSON.stringify({ count, seats, dev }));

  const start = () => {
    if (deckTooSmall) {
      // Con una baraja chica el menú no puede jugar: se abre "Ajustar" con el aviso a la vista.
      tap();
      setView('prep');
      return;
    }
    enterGameScreen();
    audio.unlock();
    audio.play('turnYou');
    remember();
    const players = seats.slice(0, count).map((s, i) => ({ name: s.name.trim() || t.playerDefault(i + 1), isBot: s.isBot }));
    onStart({
      id: Date.now(),
      setup: { players, seed: seed.trim() ? Number(seed) : undefined, shuffleSeats: true, deckCounts: activeDeck?.counts },
      dev,
    });
  };
  const online = () => {
    tap();
    remember();
    onOnline(seats[0].name.trim() || t.hostDefault, dev, activeDeck?.counts);
  };

  if (view === 'menu') {
    const cardText: Record<MenuCardId, { name: string; tag: string; text: string; go: () => void }> = {
      learn: {
        name: t.howToPlay,
        tag: t.menuLearnTag,
        text: t.menuLearnText,
        go: () => {
          tap();
          enterGameScreen();
          onTutorial();
        },
      },
      online: { name: t.playOnline, tag: t.menuOnlineTag, text: t.menuOnlineText, go: online },
      play: { name: t.playLocal, tag: t.menuPlayTag, text: t.menuPlayText(count - humans, humans), go: start },
      cards: {
        name: t.compendiumShort,
        tag: t.menuCardsTag,
        text: t.menuCardsText,
        go: () => {
          tap();
          onCompendium();
        },
      },
      art: {
        name: t.viewArt,
        tag: t.menuArtTag,
        text: t.menuArtText,
        go: () => {
          tap();
          onGallery();
        },
      },
    };
    return (
      <div className="menu" ref={menuRef}>
        <Scene arenaRef={menuRef} variant="menu" />
        <div className="menu__corner menu__corner--l">
          <LangToggle compact />
          <p className="menu__legal" title={t.copyright}>
            © 2026 Ludika · v{pkg.version}
          </p>
        </div>
        <div className="menu__corner menu__corner--r">
          <div className="menu__sound">
            <button
              type="button"
              className={`hud__btn${settings.music ? '' : ' is-off'}`}
              onClick={() => {
                audio.unlock();
                updateSettings({ music: !settings.music });
              }}
              title={settings.music ? t.menuMusicOn : t.musicOffTitle}
              aria-label={t.menuMusic}
              aria-pressed={settings.music}
            >
              <Sprite name="nota" scale={2} />
            </button>
            <button
              type="button"
              className={`hud__btn${settings.sfx ? '' : ' is-off'}`}
              onClick={() => {
                audio.unlock();
                updateSettings({ sfx: !settings.sfx });
                audio.play('click');
              }}
              title={settings.sfx ? t.sfxOnTitle : t.sfxOffTitle}
              aria-label={t.menuSfx}
              aria-pressed={settings.sfx}
            >
              <Sprite name="parlante" scale={2} />
            </button>
          </div>
          <nav className="menu__social" aria-label={t.followUs}>
            {SOCIAL_LINKS.map((s) => (
              <a key={s.sprite} href={s.url} target="_blank" rel="noopener noreferrer" title={s.label} aria-label={s.label} onClick={tap}>
                <Sprite name={s.sprite} scale={2} />
              </a>
            ))}
          </nav>
        </div>

        <header className="menu__head">
          <HeroPlaque title={t.gameTitle} />
          <p className="menu__sub">{t.setupSub}</p>
          <button
            type="button"
            className="menu__adjust"
            onClick={() => {
              tap();
              setView('prep');
            }}
          >
            {t.menuFighters(count)} · <span>{t.menuAdjust}</span>
          </button>
        </header>

        <div className="menu__deck" title={t.menuDeck(deckTotal)}>
          <span className="menu__deck-pile" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="menu__deck-num">{deckTotal}</span>
        </div>

        <nav className="menu__hand" aria-label={t.menuHandAria}>
          {MENU_CARDS.map((c, i) => {
            const k = i - (MENU_CARDS.length - 1) / 2;
            const copy = cardText[c.id];
            const main = c.id === 'play';
            return (
              <button
                key={c.id}
                type="button"
                className={`card card--${c.type} menu-card${main ? ' card--selected is-main' : ''}`}
                style={{ '--k': k, '--k2': k * k, '--p': k < 0 ? k + 0.5 : k > 0 ? k - 0.5 : 0, '--n': i } as CSSProperties}
                onClick={copy.go}
                onMouseEnter={() => audio.play('hover')}
              >
                <span className="card__name">{copy.name}</span>
                <span className="card__art">
                  <Sprite name={c.sprite} scale={4} />
                </span>
                <span className="card__type">{copy.tag}</span>
                <span className="card__text">{copy.text}</span>
              </button>
            );
          })}
        </nav>
      </div>
    );
  }

  return (
    <div className="setup">
      <div className="setup__panel">
        <div className="setup__lang">
          <LangToggle />
        </div>
        <h2 className="title title--small setup__title">{t.prepTitle}</h2>

        <div className="setup__cols">
          <div className="setup__col">
            <div className="setup__field">
              <span className="setup__label">{t.fighters}</span>
              <div className="seg">
                {[2, 3, 4, 5, 6].map((n) => (
                  <button
                    key={n}
                    className={n === count ? 'is-on' : ''}
                    onClick={() => {
                      tap();
                      setCount(n);
                    }}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="setup__seats">
              {seats.slice(0, count).map((s, i) => (
                <div key={i} className="setup__seat" style={{ '--seat': SEAT_COLORS[i] } as CSSProperties}>
                  <Sprite name={characterOf(i)} scale={3} className="idle" />
                  <input
                    value={s.name}
                    onChange={(e) => update(i, { name: e.target.value })}
                    maxLength={14}
                    placeholder={t.playerDefault(i + 1)}
                    aria-label={t.seatNameAria(i + 1)}
                  />
                  <div className="seg seg--small">
                    <button
                      className={!s.isBot ? 'is-on' : ''}
                      onClick={() => {
                        tap();
                        update(i, { isBot: false });
                      }}
                    >
                      {t.human}
                    </button>
                    <button
                      className={s.isBot ? 'is-on' : ''}
                      onClick={() => {
                        tap();
                        update(i, { isBot: true });
                      }}
                    >
                      {t.bot}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p className="setup__hint">{t.setupHint}</p>
          </div>

          <div className="setup__col setup__col--opts">
            <div className="setup__field">
              <span className="setup__label">{t.deck}</span>
              <div className="setup__deck">
                <select
                  className="setup__select"
                  value={deckStore.activeId ?? ''}
                  onChange={(e) => {
                    tap();
                    setActiveDeck(e.target.value || null);
                  }}
                  aria-label={t.deckAria}
                >
                  <option value="">
                    {t.standard} ({standardTotal} {t.cards(standardTotal)})
                  </option>
                  {deckStore.decks.map((d) => {
                    const n = countDeckTotal(d.counts);
                    return (
                      <option key={d.id} value={d.id}>
                        {d.name} ({n} {t.cards(n)})
                      </option>
                    );
                  })}
                </select>
                <button
                  className="btn btn--small"
                  onClick={() => {
                    tap();
                    remember();
                    onCompendium();
                  }}
                >
                  {t.customize}
                </button>
              </div>
            </div>
            {deckTooSmall && <p className="setup__warn">{t.deckTooSmall(deckTotal, count * 5, count)}</p>}

            <div className="setup__field">
              <span className="setup__label">{t.pace}</span>
              <div className="seg">
                <button
                  className={settings.speed === 'cine' ? 'is-on' : ''}
                  onClick={() => {
                    tap();
                    updateSettings({ speed: 'cine' });
                  }}
                >
                  <Sprite name="cine" scale={2} /> {t.cinematic}
                </button>
                <button
                  className={settings.speed === 'rapido' ? 'is-on' : ''}
                  onClick={() => {
                    tap();
                    updateSettings({ speed: 'rapido' });
                  }}
                >
                  <Sprite name="rayo" scale={2} /> {t.fast}
                </button>
              </div>
            </div>

            <div className="setup__row">
              <label className="check">
                <input type="checkbox" checked={dev} onChange={(e) => setDev(e.target.checked)} />
                {t.devMode}
              </label>
              <input
                className="setup__seed"
                placeholder={t.seedPlaceholder}
                value={seed}
                onChange={(e) => setSeed(e.target.value.replace(/\D/g, ''))}
                aria-label={t.seedAria}
              />
            </div>

            <div className="setup__go">
              <div className="setup__modes">
                <button className="btn btn--big btn--gold" onClick={start} disabled={deckTooSmall}>
                  {t.playLocal}
                  <small>{t.playLocalSub}</small>
                </button>
              </div>
              <button
                className="btn btn--small"
                onClick={() => {
                  tap();
                  remember();
                  setView('menu');
                }}
              >
                {t.back}
              </button>
            </div>
          </div>
        </div>
        <footer className="setup__footer">
          <p className="setup__copyright">{t.copyright}</p>
        </footer>
      </div>
      <div className="setup__version" aria-label={`v${pkg.version}`}>
        v{pkg.version}
      </div>
    </div>
  );
}
