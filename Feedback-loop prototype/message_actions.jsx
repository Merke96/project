// MessageActions: thumbs + sources/copy + feedback flow for a single bot message

const FEEDBACK_CATEGORIES_DEFAULT = [
  "Forkert svar",
  "Delvist korrekt svar",
  "Overflødig info",
  "Svarer ikke på spørgsmålet",
  "Manglende kilder",
];

function MessageActions({ messageId, categories, sources, copyText, onSubmitFeedback }) {
  const [vote, setVote] = React.useState(null); // null | 'up' | 'down'
  const [selected, setSelected] = React.useState([]);
  const [comment, setComment] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [showSubmitTooltip, setShowSubmitTooltip] = React.useState(false);
  const [showUrgentTooltip, setShowUrgentTooltip] = React.useState(false);
  const [urgent, setUrgent] = React.useState(false);
  const [showSources, setShowSources] = React.useState(false);
  const [copyDone, setCopyDone] = React.useState(false);

  const cats = categories || FEEDBACK_CATEGORIES_DEFAULT;

  const handleThumbUp = () => {
    if (submitted) return;
    setVote(vote === 'up' ? null : 'up');
  };

  const handleThumbDown = () => {
    if (submitted) return;
    if (vote === 'down') {
      setVote(null);
      setSelected([]);
      setUrgent(false);
    } else {
      setVote('down');
    }
  };

  const handleCancel = () => {
    setVote(null);
    setSelected([]);
    setComment("");
    setUrgent(false);
  };

  const handleCopy = () => {
    if (!copyText) return;
    navigator.clipboard.writeText(copyText).then(() => {
      setCopyDone(true);
      setTimeout(() => setCopyDone(false), 2000);
    });
  };

  const toggleCat = (cat) => {
    setSelected((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleUrgent = () => setUrgent((u) => !u);

  const handleSubmitClick = () => {
    if (selected.length === 0) return;
    setSubmitted(true);
    setShowSubmitTooltip(false);
    onSubmitFeedback && onSubmitFeedback({
      messageId,
      type: 'negative',
      categories: selected,
      comment,
      urgent,
    });
  };

  const canSubmit = selected.length > 0;

  return (
    <div>
      <div className="actions">
        <button
          className={`actions__btn ${showSources ? 'active' : ''}`}
          type="button"
          onClick={() => setShowSources((s) => !s)}
        >
          Kilder <Icons.Chevron style={{width: 12, height: 12, transition: 'transform 0.18s', transform: showSources ? 'rotate(180deg)' : 'none'}}/>
        </button>
        <button className="actions__btn" type="button" onClick={handleCopy}>
          <Icons.Copy style={{width: 14, height: 14}}/> {copyDone ? 'Kopieret!' : 'Kopiér svar'}
        </button>
        <button
          className={`thumb thumb--up ${vote === 'up' ? 'active' : ''}`}
          onClick={handleThumbUp}
          disabled={submitted && vote !== 'up'}
          aria-label="Godt svar"
          title="Godt svar"
        >
          <Icons.ThumbUp/>
        </button>
        <button
          className={`thumb thumb--down ${vote === 'down' ? 'active' : ''}`}
          onClick={handleThumbDown}
          disabled={submitted && vote !== 'down'}
          aria-label="Dårligt svar"
          title="Dårligt svar"
        >
          <Icons.ThumbDown/>
        </button>

        {vote === 'up' && !submitted && (
          <span className="passive-note">Positiv feedback afgivet</span>
        )}

        {submitted && vote === 'down' && (
          <span className="feedback-sent">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Feedback blev sendt
          </span>
        )}
      </div>

      {showSources && (
        <div className="sources-panel">
          <div className="sources-panel__label">Kilder anvendt i dette svar</div>
          {(!sources || sources.length === 0) ? (
            <span style={{color:'#a8a499', fontStyle:'italic', fontSize:12}}>Ingen kilder registreret</span>
          ) : (
            sources.map((s, i) => (
              <a key={i} href="#" onClick={(e) => e.preventDefault()} className="sources-panel__item">
                <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}>
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                {s.label}
              </a>
            ))
          )}
        </div>
      )}

      {vote === 'down' && !submitted && (
        <div className="feedback-form">
          <div className="feedback-form__label">Vælg mindst én kategori:</div>
          <div className="chip-row">
            {cats.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip ${selected.includes(cat) ? 'active' : ''}`}
                onClick={() => toggleCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="feedback-form__commentlabel">Uddyb gerne fejlen i kommentaret:</div>
          <textarea
            className="feedback-form__textarea"
            placeholder="Beskriv fejlen i detaljer eller hvad fejlen var, her eller noter dertil"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <div className="feedback-form__footer">
            <button
              type="button"
              className="btn-urgent"
              data-urgent={urgent ? 'true' : 'false'}
              onClick={toggleUrgent}
              onMouseEnter={() => setShowUrgentTooltip(true)}
              onMouseLeave={() => setShowUrgentTooltip(false)}
              aria-label="Markér som hastende"
              aria-pressed={urgent}
              style={urgent ? {
                background: '#c93b3b',
                borderColor: '#c93b3b',
                color: '#ffffff',
              } : {}}
            >
              <span className="btn-urgent__icon">!</span>
              {showUrgentTooltip && (
                <div className="tooltip tooltip--urgent show">
                  Markér hvis fejlen haster
                </div>
              )}
            </button>
            <button type="button" className="btn-cancel" onClick={handleCancel}>
              Afbryd
            </button>
            <button
              type="button"
              className="btn-submit"
              onClick={handleSubmitClick}
              disabled={!canSubmit}
              onMouseEnter={() => !canSubmit && setShowSubmitTooltip(true)}
              onMouseLeave={() => setShowSubmitTooltip(false)}
            >
              Indsend
              {showSubmitTooltip && !canSubmit && (
                <div className="tooltip show">
                  Markér først relateret kategori
                </div>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

window.MessageActions = MessageActions;
window.FEEDBACK_CATEGORIES_DEFAULT = FEEDBACK_CATEGORIES_DEFAULT;
