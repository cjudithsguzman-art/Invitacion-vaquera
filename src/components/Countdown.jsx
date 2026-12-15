import { useEffect, useState } from 'react';
import { SheriffStar } from './Icons.jsx';

const pad = (n) => String(n).padStart(2, '0');

/* Estrella de sheriff con los días que faltan y las horas, minutos y segundos debajo */
export default function Countdown({ date }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // La fecha sin zona horaria se interpreta en la hora local del invitado
  let t = Math.max(0, new Date(date).getTime() - now);
  const d = Math.floor(t / 864e5); t -= d * 864e5;
  const h = Math.floor(t / 36e5); t -= h * 36e5;
  const m = Math.floor(t / 6e4); t -= m * 6e4;
  const s = Math.floor(t / 1e3);

  return (
    <div className="star">
      <div className="badge">
        <SheriffStar />
        <div><b>{d}</b><span>{d === 1 ? 'día' : 'días'}</span></div>
      </div>
      <p className="clock">{`${pad(h)} h ${pad(m)} min ${pad(s)} s`}</p>
    </div>
  );
}
