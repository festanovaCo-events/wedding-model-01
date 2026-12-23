/**
 * Textos que arman la página del modelo 01. Los datos de la boda viven en WEDDING_INFO.
 */
export const MODEL_01_INFO = {
  events: {
    heading: 'Eventos',
    day: 'Día',
    schedule: 'Agendar',
    place: 'Lugar',
    address: 'Dirección',
    directions: '¿Cómo llegar?',
  },
  gifts: {
    title: 'Lluvia de sobres',
    description:
      'Sus buenos deseos son suficientes para nosotros y en caso de querer hacernos un regalito, este puede ser en efectivo',
  },
  instagram: {
    title: 'Compartimos este día junto a vos',
    description: 'Compartí tus fotos y videos de ese hermoso día',
    buttonText: 'Ver en Instagram',
  },
  modals: {
    dressCode: {
      title: 'Elegante formal',
      iconAlt: 'Vestuario',
      description:
        'Queremos que cada uno de ustedes se sienta especial y luzca espectacular en nuestro dia tan especial.',
    },
    tipsAndNotes: {
      title: 'Tips y Notas',
      iconAlt: 'Tips y Notas',
      description:
        'Se reserva el color blanco (en todas sus tonalidades) para el vestido de novia. No olvides confirmar tu asistencia.',
    },
  },
  instructions: {
    title: 'Fiesta',
    description: 'Hagamos juntos una fiesta épica. Aquí algunos detalles a tener en cuenta.',
    cards: [
      {
        id: 'music',
        title: 'Música',
        description: 'Una orientación para<br />tu vestuario',
        animationKey: 'sounds',
        label: 'Sugerir canción',
      },
      {
        id: 'dress',
        title: 'Vestuario',
        description: 'Una orientación para<br />tu vestuario',
        animationKey: 'dress',
        label: 'Ver más',
      },
      {
        id: 'tips',
        title: 'Tips y Notas',
        description: 'Una orientación para<br />tu vestuario',
        animationKey: 'tips',
        label: 'Información',
      },
    ],
  },
  countdown: {
    title: 'Falta',
    days: 'días',
    hours: 'hs',
    minutes: 'min',
    seconds: 'seg',
  },
  portraits: {
    title: 'Retratos de Nuestro Amor',
    description: 'Un minuto, un segundo, un instante que queda en la eternidad',
    caption: 'Imagen ampliada',
    alt: 'Retrato {index} de {total}',
  },
  banner: {
    videoLabel:
      'Video decorativo de fondo sin audio. Este video es puramente visual y no contiene información esencial.',
    videoFallback:
      'Tu navegador no soporta la reproducción de video HTML5. Este video es decorativo, no contiene audio, y no afecta la funcionalidad ni la accesibilidad del sitio. El contenido principal está disponible en el resto de la página.',
  },
  guide: {
    title: '¡No olvides confirmar tu asistencia!',
    body: 'Tu confirmación nos ayuda a organizar todo. Solo te tomará un momento.',
    later: 'Más tarde',
  },
  rsvp: {
    confirmPresence: 'Confírmanos tu presencia',
    ceremony: 'Confirmar asistencia a ceremonia',
    suggestSong: 'Sugerir canción',
    scheduleParty: 'Agendar Fiesta',
    scheduleCeremony: 'Agendar Ceremonia',
  },
} as const;
