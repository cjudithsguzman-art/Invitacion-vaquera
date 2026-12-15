import { useEffect, useRef, useState } from 'react';
import { createConfetti } from '../lib/confetti.js';
import { createCowboySong } from '../lib/cowboySong.js';
import Countdown from './Countdown.jsx';
import { IconDefs, Sep, Mini, Hat, Clock, Pin, Foot, SpeakerOn, SpeakerOff } from './Icons.jsx';

function readSaved(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
}

/* Invitación vaquera completa. Todo el contenido viene de "data" (src/invitations/*.js) */
export default function Invitation({ data }) {
  const { images, alt, doors, place, rsvp } = data;
  const storeKey = 'rsvp-' + data.slug;

  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(true);
  const [listened, setListened] = useState(false);
  const [name, setName] = useState(() => readSaved(storeKey)?.nombre || '');
  const [people, setPeople] = useState(() => readSaved(storeKey)?.n || 1);
  const [warn, setWarn] = useState('');

  const fxRef = useRef(null);
  const nameRef = useRef(null);
  const confetti = useRef(null);
  const song = useRef(null);

  useEffect(() => { document.title = data.pageTitle; }, [data.pageTitle]);

  // Confeti y canción: se crean al mostrar la invitación y se liberan al salir
  useEffect(() => {
    confetti.current = createConfetti(fxRef.current);
    song.current = data.music ? createCowboySong() : null;
    return () => {
      confetti.current?.destroy();
      song.current?.destroy();
    };
  }, [data.music]);

  // Recuerda el nombre y el número de personas en el teléfono del invitado
  useEffect(() => {
    try { localStorage.setItem(storeKey, JSON.stringify({ nombre: name, n: people })); } catch {}
  }, [storeKey, name, people]);

  function play() {
    if (song.current?.play()) setSound(true);
  }

  function listen() {
    setListened(true);
    play();
  }

  function openDoors() {
    setOpen(true);
    if (sound) play();
    setTimeout(() => confetti.current?.burst(), 500);
  }

  function toggleSound() {
    if (!song.current) return;
    if (!sound || !song.current.started) { play(); return; }
    song.current.pause();
    setSound(false);
  }

  // Enlaces de WhatsApp con el mensaje ya escrito
  const who = name.trim() || '(sin nombre)';
  const gente = people === 1 ? '1 persona' : `${people} personas`;
  const wa = (msg) => `https://wa.me/${rsvp.whatsapp}?text=${encodeURIComponent(msg)}`;

  const confirm = (yes) => (e) => {
    if (!name.trim()) {
      e.preventDefault();
      setWarn('Escribe tu nombre antes de confirmar.');
      nameRef.current?.focus();
      return;
    }
    if (yes) confetti.current?.burst();
  };

  return (
    <>
      <div className="bg" aria-hidden="true" style={{ backgroundImage: `url(${images.background})` }} />

      <main>
        <div className={`wrap${open ? ' open' : ''}`}>
          {data.music && (
            <button className={`pre${listened ? ' done' : ''}`} type="button" onClick={listen}>
              <SpeakerOn />
              {doors.listen}
            </button>
          )}

          <button className="doors" type="button" aria-label="Abrir la invitación" onClick={openDoors}>
            <div className="door l">{doors.left}</div>
            <div className="door r">{doors.right}</div>
            <span className="tap">{doors.hint}</span>
          </button>

          <article className="card">
            <h1><img className="titulo" src={images.title} alt={alt.title} /></h1>

            <div className="grid">
              <div className="left">
                <p className="wanted"><img src={images.banner} alt={alt.banner} /></p>
                <IconDefs />
                <div className="info">
                  <Sep />
                  <section className="c2">
                    <h3><Hat />Cuándo</h3>
                    <Mini />
                    <div className="row">
                      <Clock />
                      <p>
                        {data.when.map((line, i) => (
                          <span key={i}>{i > 0 && <br />}{line}</span>
                        ))}
                      </p>
                    </div>
                  </section>
                  <Sep />
                  <section className="c2">
                    <h3>Dónde</h3>
                    <Mini />
                    <div className="row">
                      <Pin />
                      <p>
                        <b>{place.name}</b> {place.address} ·{' '}
                        <a href={place.mapsUrl} target="_blank" rel="noopener noreferrer">Ver mapa</a>
                      </p>
                    </div>
                  </section>
                  <Foot />
                </div>
              </div>

              <div className="jess"><img className="hero" src={images.hero} alt={alt.hero} /></div>
            </div>

            <section className="rsvp" aria-labelledby="rt">
              <div className="rhead">
                <h2 id="rt">{rsvp.title}</h2>
                <Countdown date={data.eventDate} />
              </div>

              <label htmlFor="nombre">Tu nombre</label>
              <input
                id="nombre"
                ref={nameRef}
                placeholder="Ej. Familia Pérez"
                autoComplete="name"
                value={name}
                onChange={(e) => { setName(e.target.value); setWarn(''); }}
              />

              <label id="pl">¿Cuántas personas vienen?</label>
              <div className="stepper" role="group" aria-labelledby="pl">
                <button type="button" aria-label="Una persona menos" onClick={() => setPeople((v) => Math.max(1, v - 1))}>−</button>
                <output aria-live="polite">{people}</output>
                <button type="button" aria-label="Una persona más" onClick={() => setPeople((v) => Math.min(rsvp.maxPeople, v + 1))}>+</button>
              </div>

              <div className="choice">
                <a className="btn" href={wa(rsvp.yesMessage(who, gente))} target="_blank" rel="noopener noreferrer" onClick={confirm(true)}>
                  {rsvp.yesLabel}
                </a>
                <a className="btn no" href={wa(rsvp.noMessage(who))} target="_blank" rel="noopener noreferrer" onClick={confirm(false)}>
                  {rsvp.noLabel}
                </a>
              </div>
              <p className="warn" aria-live="polite">{warn}</p>
              <p className="help">Se abrirá WhatsApp con tu mensaje listo; solo toca enviar.</p>
            </section>
          </article>
        </div>
      </main>

      <canvas id="fx" ref={fxRef} />

      {data.music && (
        <button className={`snd${open ? ' on' : ''}`} type="button" aria-pressed={sound} aria-label="Sonido" onClick={toggleSound}>
          <SpeakerOn className="on" />
          <SpeakerOff className="off" />
        </button>
      )}
    </>
  );
}
