export const TEMATY = {
  wycieczki: 'Wycieczki',
  wyklady: 'Wykłady',
  erasmus: 'Erasmus+',
  koncerty: 'Koncerty i występy',
  zycie: 'Życie Stowarzyszenia',
} as const;
export type Temat = keyof typeof TEMATY;

export const MENU = [
  { href: '/', label: 'Start' },
  { href: '/aktualnosci/', label: 'Aktualności' },
  { href: '/kalendarz/', label: 'Kalendarz wydarzeń' },
  { href: '/harmonogram/', label: 'Harmonogram zajęć' },
  { href: '/o-nas/', label: 'O nas' },
  { href: '/erasmus/', label: 'Erasmus+ i granty' },
  { href: '/archiwum/', label: 'Archiwum' },
  { href: '/kontakt/', label: 'Kontakt' },
];

// Przykładowy komunikat (w docelowej wersji włączany jednym polem)
export const KOMUNIKAT = 'Przykładowy komunikat: wykład 14 stycznia rozpocznie się wyjątkowo o 16:00.';

// Przykładowe wydarzenia (docelowo z biuletynu)
export const WYDARZENIA = [
  { data: '2027-01-07', godzina: '17:00', tytul: 'Wykład czwartkowy', opis: 'Temat i prowadzący według biuletynu.' },
  { data: '2027-01-14', godzina: '16:00', tytul: 'Wykład czwartkowy', opis: 'Wyjątkowo o godzinie 16:00.' },
  { data: '2027-01-16', godzina: '16:00', tytul: 'Biesiada Noworoczna', opis: 'Zapisy u członków Zarządu.' },
  { data: '2027-01-21', godzina: '17:00', tytul: 'Wykład czwartkowy', opis: 'Temat i prowadzący według biuletynu.' },
  { data: '2027-01-28', godzina: '17:00', tytul: 'Wykład czwartkowy', opis: 'Temat i prowadzący według biuletynu.' },
];

// Przykładowy harmonogram zajęć sekcji (nazwy z relacji na obecnej stronie, dni i godziny przykładowe)
export const ZAJECIA = [
  { sekcja: 'Grupa wokalna Lady Vox', dzien: 'Poniedziałek', godzina: '10:00–12:00', miejsce: 'MGCKSiT' },
  { sekcja: 'Gimnastyka rehabilitacyjna', dzien: 'Wtorek', godzina: '9:00–10:00', miejsce: 'Sala gimnastyczna' },
  { sekcja: 'Grupa teatralna Apogeum', dzien: 'Wtorek', godzina: '16:00–18:00', miejsce: 'MGCKSiT' },
  { sekcja: 'Lektorat języka angielskiego', dzien: 'Środa', godzina: '10:00–11:30', miejsce: 'Klub Seniora' },
  { sekcja: 'Wykłady czwartkowe', dzien: 'Czwartek', godzina: '17:00', miejsce: 'Klub Seniora' },
  { sekcja: 'Zespół wokalny Siewie-ŻAKI', dzien: 'Piątek', godzina: '10:00–12:00', miejsce: 'MGCKSiT' },
];

const MIESIACE = ['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'];
const DNI = ['niedziela','poniedziałek','wtorek','środa','czwartek','piątek','sobota'];
export function rozbijDate(iso: string) {
  const d = new Date(iso + 'T12:00:00');
  return { dzien: d.getDate(), miesiac: MIESIACE[d.getMonth()], dzienTyg: DNI[d.getDay()], rok: d.getFullYear() };
}
