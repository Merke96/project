// Simple global feedback store — shared between chat and feedback module views.

const FeedbackStoreContext = React.createContext(null);

function useFeedbackStore() {
  return React.useContext(FeedbackStoreContext);
}

const SEED_FEEDBACK = [
  {
    id: 'fb-1',
    createdAt: '1. april 2026 · 10:41',
    categories: ['Forkert svar'],
    userId: 'A025',
    question: 'Hvordan ansøger borger om at få en byggetilladelse?',
    answerPreview: (
      <>
        <strong>Information til borger:</strong><br/>
        Borger skal søge byggetilladelse via den nationale portal <strong>Byg og Miljø</strong>.<br/>
        Læs først om, hvornår der kræves byggetilladelse:<br/>
        <a href="#" onClick={(e)=>e.preventDefault()}>Tjek om dit byggeri kræver byggetilladelse</a><br/>
        Når der skal søges, oprettes en ansøgning i Byg og Miljø.<br/>
        <a href="#" onClick={(e)=>e.preventDefault()}>Send ansøgning om byggetilladelse</a><br/>
        Borger skal vælge korrekt ansøgningstype og vedhæfte relevant materiale (tegninger, BBR-oplysninger m.m.).
      </>
    ),
    employeeComment: 'Botten bliver ved med at påstå at man ikke kan få en byggetilladelse.',
    sources: [
      { label: 'Selvbetjening – Headset Software (Yealink 2026) – medarbejder' },
      { label: 'Selvbetjening – Kræver projekt byggetilladelse? – borger' },
      { label: 'KKDK – Trin 1: Før du søger byggetilladelse – tom linje – borger' },
    ],
    rootCause: '',
    urgent: true,
    handled: false,
  },
  {
    id: 'fb-2',
    createdAt: '1. april 2026 · 11:04',
    categories: ['Delvist korrekt svar'],
    userId: 'A025',
    question: 'ansøgning til faskine',
    answerPreview: <>Kort vejledning om faskine-ansøgning leveret af chatten.</>,
    employeeComment: 'Mangler information om dimensionering.',
    sources: [
      { label: 'KKDK – Faskiner og nedsivning – borger' },
    ],
    rootCause: '',
    urgent: false,
    handled: false,
  },
  {
    id: 'fb-3',
    createdAt: '1. april 2026 · 09:43',
    categories: ['Delvist korrekt svar', 'Manglende kilder'],
    userId: 'A025',
    question: 'hvornår må man levere varer på strøget?',
    answerPreview: <>Svar indeholdt åbningstider men ingen kilde på trafikregulering.</>,
    employeeComment: '',
    sources: [
      { label: 'KKDK – Vareindlevering gågader – borger' },
    ],
    rootCause: '',
    urgent: false,
    handled: false,
  },
  {
    id: 'fb-4',
    createdAt: '1. april 2026 · 08:51',
    categories: ['Manglende kilder'],
    userId: 'A025',
    question: 'hvordan sorteres batterier?',
    answerPreview: <>Generelt svar om batterisortering uden kildehenvisning.</>,
    employeeComment: '',
    sources: [],
    rootCause: '',
    urgent: false,
    handled: false,
  },
  {
    id: 'fb-5',
    createdAt: '31. marts 2026 · 15:22',
    categories: ['Overflødig info'],
    userId: 'A019',
    question: 'åbningstider borgerservice',
    answerPreview: <>Svar om åbningstider med meget lang irrelevant indledning.</>,
    employeeComment: '',
    sources: [{ label: 'KKDK – Borgerservice åbningstider – borger' }],
    rootCause: '',
    urgent: false,
    handled: true,
  },
];

function FeedbackStoreProvider({ children }) {
  const [items, setItems] = React.useState(SEED_FEEDBACK);

  const addFromChat = (payload) => {
    const now = new Date();
    const dd = now.getDate();
    const months = ['januar','februar','marts','april','maj','juni','juli','august','september','oktober','november','december'];
    const createdAt = `${dd}. ${months[now.getMonth()]} ${now.getFullYear()} · ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    const item = {
      id: `fb-${Date.now()}`,
      createdAt,
      categories: payload.categories || [],
      userId: 'A025',
      question: payload.question || '—',
      answerPreview: payload.answerPreview || <>Chat-svar.</>,
      employeeComment: payload.comment || '',
      sources: [],
      rootCause: '',
      urgent: !!payload.urgent,
      handled: false,
    };
    setItems((prev) => [item, ...prev]);
  };

  const markHandled = (id, handled) => {
    setItems((prev) => prev.map((it) => it.id === id ? { ...it, handled } : it));
  };

  const setRootCause = (id, value) => {
    setItems((prev) => prev.map((it) => it.id === id ? { ...it, rootCause: value } : it));
  };

  const value = { items, addFromChat, markHandled, setRootCause };
  return <FeedbackStoreContext.Provider value={value}>{children}</FeedbackStoreContext.Provider>;
}

window.FeedbackStoreProvider = FeedbackStoreProvider;
window.useFeedbackStore = useFeedbackStore;
