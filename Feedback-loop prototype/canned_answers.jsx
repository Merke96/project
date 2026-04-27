// Canned AI answers for the prototype

const CANNED_BYGGETILLADELSE = (
  <>
    <h3>Information til borger:</h3>
    <p>Borger skal søge byggetilladelse via den nationale portal <strong>Byg og Miljø</strong>.</p>
    <ul>
      <li>
        Læs først om, hvornår der kræves byggetilladelse:<br/>
        <a href="#" onClick={(e)=>e.preventDefault()}>Tjek om dit byggeri kræver byggetilladelse</a>
      </li>
      <li>
        Når der skal søges, oprettes en ansøgning i Byg og Miljø.<br/>
        <a href="#" onClick={(e)=>e.preventDefault()}>Send ansøgning om byggetilladelse</a>
      </li>
      <li>
        Borger skal vælge korrekt ansøgningstype og vedhæfte relevant materiale (tegninger, BBR-oplysninger m.m.).<br/>
        <a href="#" onClick={(e)=>e.preventDefault()}>Ansøgningsmateriale og dokumentation til byggeri</a>
      </li>
      <li>
        Det anbefales at bruge en privat byggerådgiver:<br/>
        <a href="#" onClick={(e)=>e.preventDefault()}>Sådan kan en privat byggerådgiver hjælpe dig med din byggesag</a>
      </li>
    </ul>
    <p>Borger må først starte byggeriet, når byggetilladelsen er modtaget i Byg og Miljø.</p>
    <h3>Til servicemedarbejder:</h3>
    <p>Ingen særskilt intern arbejdsgang ud over at henvise til ovenstående sider på Byg og Miljø, så Part 2 udelades.</p>
  </>
);

const CANNED_PAS = (
  <>
    <h3>Information til borger:</h3>
    <p>Et barn skal have nyt pas i følgende situationer:</p>
    <ul>
      <li>Når barnets nuværende pas udløber.</li>
      <li>Når barnet er vokset så meget, at billedet ikke længere er retvisende (typisk hvert 2.–5. år afhængigt af alder).</li>
      <li>Hvis pasoplysninger ændres (f.eks. navneskift).</li>
      <li>Hvis passet er bortkommet eller beskadiget.</li>
    </ul>
    <p>Bestil tid og medbring barnet i Borgerservice. Begge forældremyndighedsindehavere skal som udgangspunkt give samtykke.</p>
    <h3>Til servicemedarbejder:</h3>
    <p>Tjek samtykke fra begge forældremyndighedsindehavere før udstedelse.</p>
  </>
);

const CANNED_DEFAULT = (
  <>
    <h3>Information til borger:</h3>
    <p>Tak for spørgsmålet. Her er den vejledning, vi normalt giver borgere i denne situation:</p>
    <ul>
      <li>Tjek først relevante oplysninger på <a href="#" onClick={(e)=>e.preventDefault()}>kk.dk</a>.</li>
      <li>Kontakt Borgerservice ved tvivl eller særlige forhold.</li>
      <li>Sørg for at have nødvendig dokumentation klar inden henvendelse.</li>
    </ul>
    <h3>Til servicemedarbejder:</h3>
    <p>Følg standard arbejdsgang. Henvis borger til relevante selvbetjeningsløsninger på kk.dk.</p>
  </>
);

const SOURCES_BYGGETILLADELSE = [
  { label: 'Byg og Miljø – Tjek om dit byggeri kræver byggetilladelse' },
  { label: 'KKDK – Trin 1: Før du søger byggetilladelse' },
  { label: 'KKDK – Ansøgningsmateriale og dokumentation til byggeri' },
  { label: 'KKDK – Privat byggerådgiver – medarbejdervejledning' },
];

const SOURCES_PAS = [
  { label: 'KKDK – Pas og kørekort – bestil tid i Borgerservice' },
  { label: 'Borgerservice – Vejledning om børnepas og samtykke' },
];

const SOURCES_DEFAULT = [
  { label: 'KKDK – Borgerservice – generel vejledning' },
];

function pickCannedAnswer(question) {
  const q = (question || "").toLowerCase();
  if (q.includes("byggetill") || q.includes("byggeri") || q.includes("ansøg")) return CANNED_BYGGETILLADELSE;
  if (q.includes("pas") || q.includes("barn")) return CANNED_PAS;
  return CANNED_DEFAULT;
}

function pickCannedSources(question) {
  const q = (question || "").toLowerCase();
  if (q.includes("byggetill") || q.includes("byggeri") || q.includes("ansøg")) return SOURCES_BYGGETILLADELSE;
  if (q.includes("pas") || q.includes("barn")) return SOURCES_PAS;
  return SOURCES_DEFAULT;
}

window.pickCannedAnswer = pickCannedAnswer;
window.pickCannedSources = pickCannedSources;
