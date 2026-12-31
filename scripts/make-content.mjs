// Generuje przykładowe wpisy (tytuły z obecnej strony utwsiewierz.pl, treść zastępcza)
import { writeFileSync } from 'node:fs';

const slug = (s) => s.toLowerCase()
  .replace(/[ąàáâ]/g,'a').replace(/ć/g,'c').replace(/ę/g,'e').replace(/ł/g,'l')
  .replace(/ń/g,'n').replace(/ó/g,'o').replace(/ś/g,'s').replace(/[źż]/g,'z')
  .replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

const BODY = `Treść tej relacji zostanie przeniesiona z obecnej strony UTW. W prototypie pokazujemy, jak wpis będzie wyglądał na nowej stronie: tytuł, rok, temat, kilka akapitów tekstu i galeria zdjęć.

Tekst będzie składany dużą, czytelną czcionką, a zdjęcia zmniejszone tak, aby szybko wczytywały się na telefonie. Po kliknięciu zdjęcie otworzy się w powiększeniu.`;

const news = [
  [50,'Uroczysta inauguracja roku akademickiego 2026/2027','zycie',12],
  [49,'Konferencja „Dobra żywność zaczyna się lokalnie”','wyklady',6],
  [47,'Finał Silver Silesia','koncerty',9],
  [46,'Konkurs grantowy „Dobra żywność zaczyna się lokalnie” – szczegóły','zycie',0],
  [44,'Szkolenie z zakresu Obrony Cywilnej i Ochrony Ludności','wyklady',4],
  [43,'Wizyta w NOSPR','koncerty',8],
  [42,'UTW w Siewierzu rozpoczyna rekrutację','zycie',0],
];
for (const [nr,t,temat,zdjecia] of news) {
  writeFileSync(`src/content/aktualnosci/${slug(t)}.md`,
`---\ntitle: "${t.replace(/"/g,'\\"')}"\nrok: 2026\nnr: ${nr}\ntemat: ${temat}\nzdjecia: ${zdjecia}\n---\n\n${BODY}\n`);
}

const archive = [
  [2026,41,'ERASMUS+ otwiera nowe możliwości','erasmus',6],
  [2026,39,'Sukces grupy wokalnej LADY VOX z UTW Siewierz!','koncerty',10],
  [2026,33,'XVI Jarmark Rzemiosła i Rękodzieła','zycie',12],
  [2026,29,'ERASMUS+ – Sycylia','erasmus',12],
  [2026,27,'Zakończenie Roku Akademickiego 2025/2026','zycie',12],
  [2026,17,'Wycieczka BERNINA EXPRESS','wycieczki',12],
  [2026,3,'Wykład „Zarządzanie stresem w dojrzałym wieku”','wyklady',4],
  [2025,68,'Koncert Wiedeński','koncerty',9],
  [2025,64,'Śląski Festiwal Nauki','wyklady',7],
  [2025,63,'Wycieczka do Krakowa','wycieczki',12],
  [2025,61,'Wykład „EX-centryczność świata” wg Olgi Tokarczuk','wyklady',3],
  [2025,54,'Szkolenie w Turcji w Manavgat','erasmus',11],
  [2025,39,'Wyjazd do Czech do Ołomuńca','wycieczki',12],
  [2025,32,'Wycieczka Kowno-Wilno-Troki','wycieczki',12],
  [2025,26,'Grupa Teatralna Apogeum nagrodzona','koncerty',5],
  [2024,41,'Wyjazd do Opery Śląskiej w Bytomiu – relacja','koncerty',8],
  [2024,30,'Wykład mgr inż. Edwarda Sołtysika: „900 lat Siewierza”','wyklady',6],
  [2024,12,'Sadzenie lasu','zycie',10],
  [2024,4,'Wycieczka samolotowa do Włoch','wycieczki',12],
  [2024,2,'Mobilności edukacyjne dla członków UTW w Siewierzu – Erasmus+','erasmus',0],
  [2023,57,'Podsumowanie projektu Erasmus+ „Coaching i inteligencja – dla wszechstronnego rozwoju seniorów”','erasmus',8],
  [2023,49,'Rajd Jurajska Jesień','wycieczki',11],
  [2023,44,'Wycieczka do Gdańska','wycieczki',12],
  [2023,43,'Wyjazd do Czech','wycieczki',10],
  [2023,26,'Koncert w NOSPR','koncerty',6],
  [2022,30,'Wyjazd na wystawę – „Van Gogh”','wycieczki',7],
  [2022,27,'Wybrano nowy skład Zarządu UTW Siewierz','zycie',2],
];
for (const [rok,nr,t,temat,zdjecia] of archive) {
  writeFileSync(`src/content/archiwum/${rok}-${slug(t)}.md`,
`---\ntitle: "${t.replace(/"/g,'\\"')}"\nrok: ${rok}\nnr: ${nr}\ntemat: ${temat}\nzdjecia: ${zdjecia}\nstaryAdres: /r${rok}/art${String(nr).padStart(2,'0')}.html\n---\n\n${BODY}\n`);
}
console.log('ok', news.length, archive.length);
