// Buduje adres z uwzględnieniem podkatalogu (np. GitHub Pages: /utw-siewierz/)
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (sciezka: string) => (sciezka.startsWith('/') ? BASE + sciezka : sciezka);
