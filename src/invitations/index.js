/*
  Lista de invitaciones del sitio.
  Cada una se abre en su propio enlace: /<slug>

  Para agregar una nueva:
    1. Crea su archivo de datos (por ejemplo src/invitations/mateo.js)
    2. Pon sus imágenes en public/invitaciones/mateo/
    3. Impórtala aquí y agrégala a la lista
*/
import liaSofia from './lia-sofia.js';

const all = [
  liaSofia,
  // mateo,
];

export const invitations = Object.fromEntries(all.map((inv) => [inv.slug, inv]));

// Invitación que se abre en la página principal ("/")
export const DEFAULT_SLUG = 'lia-sofia';
