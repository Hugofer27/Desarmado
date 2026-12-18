// Pantalla completa y horizontal en teléfonos y tabletas.
// Se pide al tocar "¡A la riña!" o "Cómo jugar" (el navegador solo lo permite dentro de un toque).
// Android la da y además gira la pantalla; Safari del iPhone no tiene pantalla completa para
// páginas: ahí se juega igual, o a pantalla completa desde "Agregar a inicio" (manifest.webmanifest).

type OrientationWithLock = ScreenOrientation & { lock?: (orientation: 'landscape') => Promise<void> };

/** Teléfonos y tabletas: dedo en vez de mouse. */
export function isTouchDevice(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
}

export function enterGameScreen(): void {
  if (!isTouchDevice()) return;
  const root = document.documentElement;
  if (document.fullscreenElement || typeof root.requestFullscreen !== 'function') return;
  root
    .requestFullscreen({ navigationUI: 'hide' })
    .then(() => (screen.orientation as OrientationWithLock | undefined)?.lock?.('landscape'))
    .catch(() => {
      /* el navegador no lo permite o el jugador lo rechazó: se sigue sin pantalla completa */
    });
}
