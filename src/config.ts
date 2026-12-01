// Site data from the brief (section 1). Single source for the number and the link used by every button.
export const WHATSAPP_DISPLAY = '+51 944 023 774';
export const WHATSAPP_URL =
  'https://wa.me/51944023774?text=Hola%2C%20quiero%20agendar%20un%20diagn%C3%B3stico%20para%20mi%20empresa.';

export const NAV = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#metodo', label: 'Método' },
  { href: '#casos', label: 'Casos' },
  { href: '#equipo', label: 'Equipo' },
] as const;

// PENDING: Umami Cloud website ID. Without it the script is not loaded.
export const UMAMI_ID = import.meta.env.PUBLIC_UMAMI_ID as string | undefined;
