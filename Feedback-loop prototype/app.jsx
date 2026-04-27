// Main app shell — chat + feedback module views

const { useState, useEffect, useRef } = React;

function extractText(node) {
  if (node == null) return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractText).join(' ');
  if (node.props && node.props.children != null) return extractText(node.props.children);
  return '';
}

function AppShell() {
  return (
    <FeedbackStoreProvider>
      <App />
    </FeedbackStoreProvider>);

}

function App() {
  const [view, setView] = useState('chat'); // 'chat' | 'feedback'
  const [messages, setMessages] = useState(() => seedMessages());
  const [input, setInput] = useState("");
  const [team, setTeam] = useState("KKDK");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef(null);
  const store = useFeedbackStore();
  const unhandledCount = store.items.filter(it => !it.handled).length;

  const FEEDBACK_CATEGORIES = [
  "Forkert svar",
  "Delvist korrekt svar",
  "Overflødig info",
  "Svarer ikke på spørgsmålet",
  "Manglende kilder"];


  useEffect(() => {
    if (view === 'chat' && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, thinking, view]);

  const handleSend = (text) => {
    const trimmed = (text || "").trim();
    if (!trimmed) return;
    const userMsg = { id: `u-${Date.now()}`, role: "user", text: trimmed };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setThinking(true);

    setTimeout(() => {
      const botMsg = {
        id: `b-${Date.now()}`,
        role: "bot",
        content: pickCannedAnswer(trimmed),
        sources: pickCannedSources(trimmed),
        question: trimmed
      };
      setMessages((m) => [...m, botMsg]);
      setThinking(false);
    }, 1100);
  };

  const handleNewChat = () => {
    setMessages([{ id: 'b-greet', role: 'bot', content: <p>Hej! Hvad kan jeg hjælpe dig med?</p> }]);
  };

  const handleFeedbackSubmit = (payload, question, answerPreview) => {
    store.addFromChat({
      ...payload,
      question: question || '—',
      answerPreview
    });
  };

  return (
    <div className="app" data-screen-label="Borgerservice chat">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar__logo" title="Logo placeholder">
          <Icons.Crest />
        </div>
        <h2>Chathistorik</h2>
        <div className="sidebar__group">
          <div className="sidebar__grouplabel">I dag</div>
          <div className="sidebar__item">Hvordan ansøger borger om a…</div>
        </div>
        <div className="sidebar__group">
          <div className="sidebar__grouplabel">De sidste 7 dage</div>
          <div className="sidebar__item">Hvordan får en byggetilladelse?</div>
          <div className="sidebar__item">Hvordan får et barn et nyt pas?</div>
          <div className="sidebar__item">Hvordan får et barn et nyt pas?</div>
        </div>
        <div className="sidebar__footer">
          <div className="crest" title="Logo placeholder">KK</div>
          <div className="sidebar__credit">Udviklet af KIT, Data Science</div>
        </div>
      </aside>

      {/* Main */}
      <section className="main">
        <header className="topbar">
          <div className="topbar__title">Borgerservice chat</div>
          <div className="topbar__sub">KK.dk</div>
          <div className="topbar__spacer" />
          {view === 'chat' &&
          <button className="btn-newchat" onClick={handleNewChat} style={{ backgroundColor: "rgb(45, 86, 201)" }}>
              Start ny chat <Icons.Plus style={{ width: 14, height: 14 }} />
            </button>
          }
          <div className="avatar">CM</div>
        </header>

        {view === 'chat' ?
        <>
            <div className="conversation" ref={scrollRef}>
              <div className="conversation__inner">
                {messages.map((m, idx) =>
              <Message
                key={m.id}
                message={m}
                prevUserMessage={idx > 0 ? messages[idx - 1] : null}
                categories={FEEDBACK_CATEGORIES}
                onSubmitFeedback={handleFeedbackSubmit} />

              )}
                {thinking &&
              <div className="message">
                    <div className="message__bullet"><Icons.Plus style={{ width: 14, height: 14 }} /></div>
                    <div className="bubble--bot">
                      <div className="typing"><span /><span /><span /></div>
                    </div>
                  </div>
              }
              </div>
            </div>

            <div className="composer-wrap">
              <div className="composer-inner">
                <div className="team-row">
                  <div className={`team-tag ${team === 'KTF' ? 'active' : ''}`} onClick={() => setTeam('KTF')}>KTF</div>
                  <div className={`team-tag ${team === 'KKDK' ? 'active' : ''}`} onClick={() => setTeam('KKDK')}>KKDK</div>
                  <div className="team-tag outlined">Vælg team</div>
                </div>
                <form className="composer" onSubmit={(e) => {e.preventDefault();handleSend(input);}}>
                  <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Skriv en besked" />
                
                  <button type="submit" className="composer__send" disabled={!input.trim()}>
                    <Icons.Send style={{ width: 16, height: 16 }} />
                  </button>
                </form>
                <div className="composer__hint">Chatten kan tage fejl. Tjek altid vigtig information.</div>
              </div>
            </div>
          </> :

        <FeedbackView />
        }
      </section>

      {/* Right rail */}
      <aside className="rail">
        <div className={`rail__item ${view === 'chat' ? '' : ''}`}>
          <Icons.Settings />
          Indstil-<br />linger
        </div>
        <div className="rail__item">
          <Icons.Prompt />
          Test<br />prompt
        </div>
        <div
          className={`rail__item ${view === 'feedback' ? 'active' : ''}`}
          onClick={() => setView(view === 'feedback' ? 'chat' : 'feedback')}
          title="Feedback">
          <div style={{position:'relative', display:'inline-flex'}}>
            <FeedbackRailIcon />
            {unhandledCount > 0 && (
              <span className="rail__badge">{unhandledCount}</span>
            )}
          </div>
          Feedback
        </div>
      </aside>
    </div>);

}

function FeedbackRailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8 10h.01" />
      <path d="M12 10h.01" />
      <path d="M16 10h.01" />
    </svg>);

}

function Message({ message, prevUserMessage, categories, onSubmitFeedback }) {
  if (message.role === 'user') {
    return (
      <div className="message message--user">
        <div className="bubble--user">{message.text}</div>
        <div className="avatar">CM</div>
      </div>);

  }
  const question = prevUserMessage && prevUserMessage.role === 'user' ? prevUserMessage.text : '';
  return (
    <div className="message">
      <div className="message__bullet" style={{ backgroundColor: "rgb(45, 86, 201)" }}><Icons.Plus style={{ width: 14, height: 14 }} /></div>
      <div className="bubble--bot">
        {message.content}
        <MessageActions
          messageId={message.id}
          categories={categories}
          sources={message.sources || []}
          copyText={extractText(message.content)}
          onSubmitFeedback={(payload) => onSubmitFeedback(payload, question, message.content)} />
        
      </div>
    </div>);

}

function seedMessages() {
  return [
  { id: 'b-greet', role: 'bot', content: <p>Hej! Hvad kan jeg hjælpe dig med?</p> },
  { id: 'u-1', role: 'user', text: 'Hvordan ansøger borger om at få en byggetilladelse?' },
  { id: 'b-1', role: 'bot', content: pickCannedAnswer('byggetilladelse'), sources: pickCannedSources('byggetilladelse') }];

}

window.App = App;
ReactDOM.createRoot(document.getElementById('root')).render(<AppShell />);