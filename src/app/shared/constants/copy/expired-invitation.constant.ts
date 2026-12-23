export const EXPIRED_INVITATION_COPY = {
  kicker: 'Invitación de boda',
  greeting: 'Hola,',
  pendingLead: 'Tienes una invitación pendiente para la boda de',
  pendingTail: 'Sin embargo, hay algo importante que debes saber.',
  meaningTitle: '¿Qué significa esto?',
  points: [
    {
      before: 'Tu lugar en la lista de invitados ',
      emphasis: 'ya no está reservado',
      after: ' para esta celebración.',
    },
    {
      before:
        'Los novios han confirmado los arreglos finales con base en los RSVPs recibidos a tiempo.',
      emphasis: '',
      after: '',
    },
    {
      before: 'Si crees que hay un error, ',
      emphasis: 'comunícate directamente',
      after: ' con los novios.',
    },
  ],
  footnote:
    'Puedes seguir viendo la invitación como recuerdo, pero recuerda que ya no estás confirmado para asistir. Si tienes dudas, contacta a los novios.',
  fallbackName: 'Invitado',
  cardTitle: 'Ver la invitación de todos modos',
  readOnly: 'Solo lectura — ya no estás confirmado para asistir',
  openTab: 'Abrir en nueva pestaña',
  iframeTitle: 'Invitación de boda',
  bannerTitle: 'La fecha límite para confirmar tu asistencia ya pasó',
  bannerDeadlineLead: 'El plazo para aceptar esta invitación venció el',
  bannerDeadlineTail: 'Ya no estás registrado como asistente confirmado.',
  bannerStatus: 'No confirmado',
} as const;
