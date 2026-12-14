// Guía rápida en pergamino y bloques visuales compartidos con "Cómo jugar".

import { useEffect } from 'react';
import { PUNOS, WEAPON_DIE, weaponDef, type CardType } from '../engine';
import { audio } from './audio/audio';
import { cardTypeLabel, proxLabel, useT, weaponName, weaponText } from './i18n';
import { Sprite } from './pixel/Sprite';

const CARD_TYPES: { type: CardType; sprite: string }[] = [
  { type: 'astucia', sprite: 'determinacion' },
  { type: 'defensa', sprite: 'escudo' },
  { type: 'evento', sprite: 'desarmado' },
  { type: 'armadura', sprite: 'armadura_acero' },
  { type: 'misterio', sprite: 'pocima_curativa' },
  { type: 'maldicion', sprite: 'fijado' },
  { type: 'bendicion', sprite: 'super_fuerte' },
];

export function ProximityGuide() {
  const { lang, t } = useT();
  return (
    <div className="guide-block">
      <p>{t.helpGoalBody}</p>
      <div className="help-prox">
        <div className="help-prox__item">
          <span className="prox prox--cercano">{proxLabel('cercano', lang)}</span>
          <span>{t.helpNearDesc}</span>
        </div>
        <div className="help-prox__item">
          <span className="prox prox--lejano">{proxLabel('lejano', lang)}</span>
          <span>{t.helpFarDesc}</span>
        </div>
      </div>
      <ul className="help-list">
        <li>{t.helpProxExtra1}</li>
        <li>{t.helpProxExtra2}</li>
        <li>{t.helpProxExtra3}</li>
      </ul>
    </div>
  );
}

export function WeaponsGuide() {
  const { lang, t } = useT();
  const weapons = [PUNOS.id, ...WEAPON_DIE] as const;
  return (
    <div className="guide-block">
      <p>{t.helpWeaponsIntro}</p>
      <div className="help-where">
        <div className="help-where__title">{t.helpWhereTitle}</div>
        <ul className="help-list">
          <li>{t.helpWhere1}</li>
          <li>{t.helpWhere2}</li>
          <li>{t.helpWhere3}</li>
        </ul>
      </div>
      <div className="help-weapons">
        {weapons.map((id) => {
          const w = id === 'punos' ? null : id;
          const d = weaponDef(w);
          return (
            <div key={id} className="help-weapon">
              <Sprite name={id} scale={2} />
              <span className="help-weapon__name">{weaponName(w, lang)}</span>
              <span className="help-weapon__dmg" title={t.nearFar}>
                <b className="dmg-near">{d.near}</b>
                <span className="dmg-sep">/</span>
                <b className="dmg-far">{d.far}</b>
              </span>
              <span className="help-weapon__desc">{weaponText(w, lang)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CardTypesGuide() {
  const { lang, t } = useT();
  return (
    <div className="guide-block">
      <p>{t.helpTypesIntro}</p>
      <div className="help-typecards">
        {CARD_TYPES.map(({ type, sprite }) => (
          <div key={type} className={`help-typecard help-typecard--${type}`}>
            <div className="help-typecard__head">
              <Sprite name={sprite} scale={2} />
              <span className={`help-type help-type--${type}`}>{cardTypeLabel(type, lang)}</span>
            </div>
            <p className="help-typecard__desc">{t.helpTypeDesc[type]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HelpModal({ onClose }: { onClose: () => void }) {
  const { t } = useT();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="overlay overlay--light"
      onClick={() => {
        audio.play('click');
        onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={t.helpTitle}
    >
      <div className="help-modal" onClick={(e) => e.stopPropagation()}>
        <div className="help-modal__head">
          <div className="help-modal__title">
            <Sprite name="espada" scale={3} />
            <h2>{t.helpTitle}</h2>
          </div>
          <button
            type="button"
            className="btn btn--small"
            onClick={() => {
              audio.play('click');
              onClose();
            }}
            aria-label={t.close}
          >
            ✕
          </button>
        </div>

        <div className="help-modal__body">
          <section className="help-sec">
            <h3>{t.helpGoalTitle}</h3>
            <ProximityGuide />
          </section>

          <section className="help-sec">
            <h3>{t.helpTurnTitle}</h3>
            <ol className="help-steps">
              <li>
                <b>{t.helpStep1Title}</b> — {t.helpStep1Desc}
              </li>
              <li>
                <b>{t.helpStep2Title}</b> — {t.helpStep2Desc}
              </li>
              <li>
                <b>{t.helpStep3Title}</b> — {t.helpStep3Desc}
              </li>
              <li>
                <b>{t.helpStep4Title}</b> — {t.helpStep4Desc}
              </li>
            </ol>
          </section>

          <section className="help-sec help-sec--full">
            <h3>{t.helpWeaponsTitle}</h3>
            <WeaponsGuide />
          </section>

          <section className="help-sec help-sec--full">
            <h3>{t.helpCombatTitle}</h3>
            <CardTypesGuide />
          </section>
        </div>
      </div>
    </div>
  );
}
