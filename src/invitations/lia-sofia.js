/*
  Datos de la invitación de Lía Sofia.
  Se abre en: https://TU-PROYECTO.vercel.app/lia-sofia

  Para crear otra invitación, copia este archivo con otro nombre,
  cambia los datos y regístralo en src/invitations/index.js
*/
const img = '/invitaciones/lia-sofia/';

export default {
  // Parte del enlace: /lia-sofia (solo minúsculas, números y guiones)
  slug: 'lia-sofia',

  // Título de la pestaña del navegador
  pageTitle: 'Cumpleaños de Lía Sofia',

  // Imágenes (están en public/invitaciones/lia-sofia/)
  images: {
    background: img + 'fondo.jpg',
    title: img + 'titulo.png',
    banner: img + 'acompaname.jpg',
    hero: img + 'vaquerita.png',
  },
  alt: {
    title: 'Lía cumple 9',
    banner: '¡Acompáñame a celebrar!',
    hero: 'Vaquerita con sombrero rojo',
  },

  // Textos de la entrada
  doors: {
    left: '¡Yii',
    right: 'ja!',
    hint: 'Toca las puertas para entrar',
    listen: 'Toca aquí para escuchar',
  },

  // Fecha y hora de la fiesta (hora local, formato AAAA-MM-DDTHH:MM:SS)
  eventDate: '2026-12-26T16:00:00',

  // Tarjeta "Cuándo" (cada elemento es un renglón)
  when: ['Sábado 26 de diciembre,', '4:00 p. m.'],

  // Tarjeta "Dónde"
  place: {
    name: "Salón Marios Kid's,",
    address: 'Margarita Maza de Juárez 652, Oviedo Mota',
    mapsUrl: 'https://maps.app.goo.gl/MqYAhDj2XFu25Xs9A',
  },

  // Confirmación por WhatsApp (número con lada de país, sin + ni espacios)
  rsvp: {
    whatsapp: '524433993631',
    title: 'Confirma tu asistencia',
    yesLabel: '¡Yiija, ahí estaré!',
    noLabel: 'No podré ir',
    maxPeople: 15,
    yesMessage: (who, people) =>
      `¡Hola! Soy ${who}. Confirmo que voy al cumpleaños de Lía Sofia el sábado 26 de diciembre. Vamos ${people}. 🤠`,
    noMessage: (who) =>
      `¡Hola! Soy ${who}. Lo siento, no podré ir al cumpleaños de Lía Sofia. ¡Que se la pase increíble! 🌵`,
  },

  // Canción vaquera original (true = con música, false = sin música)
  music: true,
};
