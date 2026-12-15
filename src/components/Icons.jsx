/* Íconos dibujados a mano para la invitación (SVG, sin archivos externos) */

/* Estrella y corazón reutilizables: se definen una vez y se usan con <use href="#i-star"> */
export function IconDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <symbol id="i-star" viewBox="0 0 24 24">
        <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8Z" fill="#ffc93c" stroke="#7a4a12" strokeWidth="1.4" strokeLinejoin="round" />
      </symbol>
      <symbol id="i-heart" viewBox="0 0 24 24">
        <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11Z" fill="#e8463a" />
      </symbol>
    </svg>
  );
}

const Use = ({ id, className }) => (
  <svg className={className} aria-hidden="true"><use href={`#${id}`} /></svg>
);

/* Estrella — línea punteada — corazón — línea punteada — estrella */
export function Sep() {
  return (
    <div className="sep" aria-hidden="true">
      <Use id="i-star" /><span /><Use id="i-heart" className="h" /><span /><Use id="i-star" />
    </div>
  );
}

/* Línea delgada con corazón al centro */
export function Mini() {
  return (
    <div className="mini" aria-hidden="true">
      <span /><Use id="i-heart" /><span />
    </div>
  );
}

export function Hat() {
  return (
    <svg className="hat" viewBox="0 0 64 40" aria-hidden="true">
      <path d="M4 28c6 6 22 9 34 7s22-8 24-14c-6 4-14 5-18 4l-2-12C40 6 34 3 30 5c-3 1-5 0-8-1-4-1-7 3-7 8l-1 12c-4 1-8 1-10 4Z" fill="#c8874a" stroke="#6b3a1e" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M15 22c8 3 20 3 28 0l1 4c-9 3-21 3-30 0Z" fill="#e23b2e" />
    </svg>
  );
}

export function Clock() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="17" r="12" fill="#fff" stroke="#6b3a1e" strokeWidth="2.6" />
      <path d="M16 10v7l5 4" fill="none" stroke="#6b3a1e" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 6l-2-2M7 3.5 6 1M28 6l2-2" stroke="#ffc93c" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Pin() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <ellipse cx="16" cy="29" rx="9" ry="2.4" fill="#e9c08a" />
      <path d="M16 28s-9-9.5-9-16a9 9 0 0 1 18 0c0 6.5-9 16-9 16Z" fill="#c8874a" stroke="#6b3a1e" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="16" cy="12" r="3.6" fill="#fff" stroke="#6b3a1e" strokeWidth="2.2" />
    </svg>
  );
}

/* Herradura entre dos corazones */
export function Foot() {
  return (
    <div className="foot" aria-hidden="true">
      <Use id="i-heart" className="h" />
      <svg className="shoe" viewBox="0 0 40 40">
        <path d="M9 6C5 12 4 20 7 27c3 6 9 9 13 9s10-3 13-9c3-7 2-15-2-21l-6 2c3 5 4 10 2 15-1 3-4 5-7 5s-6-2-7-5c-2-5-1-10 2-15Z" fill="#e0a24a" stroke="#6b3a1e" strokeWidth="2.2" strokeLinejoin="round" />
        <g fill="#6b3a1e">
          <circle cx="9.5" cy="14" r="1.3" /><circle cx="9" cy="21" r="1.3" /><circle cx="12" cy="28" r="1.3" />
          <circle cx="30.5" cy="14" r="1.3" /><circle cx="31" cy="21" r="1.3" /><circle cx="28" cy="28" r="1.3" />
        </g>
      </svg>
      <Use id="i-heart" className="h" />
    </div>
  );
}

/* Estrella de sheriff de la cuenta regresiva */
export function SheriffStar() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path fill="var(--sun)" stroke="#b07a1a" strokeWidth="2" d="M50 4 61 32 92 34 68 54 76 86 50 68 24 86 32 54 8 34 39 32Z" />
      <g fill="#b07a1a">
        <circle cx="50" cy="4" r="4" /><circle cx="92" cy="34" r="4" /><circle cx="76" cy="86" r="4" />
        <circle cx="24" cy="86" r="4" /><circle cx="8" cy="34" r="4" />
      </g>
    </svg>
  );
}

const speaker = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export function SpeakerOn({ className }) {
  return (
    <svg className={className} {...speaker}>
      <path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor" />
      <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />
    </svg>
  );
}

export function SpeakerOff({ className }) {
  return (
    <svg className={className} {...speaker}>
      <path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor" />
      <path d="M16 9l5 6M21 9l-5 6" />
    </svg>
  );
}
