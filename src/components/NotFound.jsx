import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { DEFAULT_SLUG } from '../invitations/index.js';

/* Se muestra cuando el enlace no corresponde a ninguna invitación */
export default function NotFound() {
  useEffect(() => { document.title = 'Invitación no encontrada'; }, []);
  return (
    <main className="nf">
      <div>
        <h1>¡Ups, vaquero!</h1>
        <p>No encontramos esta invitación. Revisa que el enlace esté completo.</p>
        <p><Link to={`/${DEFAULT_SLUG}`}>Ir a la invitación principal</Link></p>
      </div>
    </main>
  );
}
