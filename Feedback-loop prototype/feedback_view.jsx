// Feedback module view — two tabs: Oversigt and Arkiveret

const { useState: useStateFV } = React;

function FeedbackView() {
  const store = useFeedbackStore();
  const [tab, setTab] = useStateFV('oversigt'); // 'oversigt' | 'arkiv'
  const [expandedId, setExpandedId] = useStateFV(null);

  const filtered = store.items.filter(it => tab === 'oversigt' ? !it.handled : it.handled);
  // urgent first in oversigt
  const sorted = [...filtered].sort((a, b) => {
    if (tab === 'oversigt') {
      if (a.urgent !== b.urgent) return a.urgent ? -1 : 1;
    }
    return 0;
  });

  return (
    <div className="feedback-view" data-screen-label="Feedback module">
      <div className="fv-tabs">
        <button
          className={`fv-tab ${tab === 'oversigt' ? 'active' : ''}`}
          onClick={() => { setTab('oversigt'); setExpandedId(null); }}
        >
          Oversigt over feedback
        </button>
        <button
          className={`fv-tab ${tab === 'arkiv' ? 'active' : ''}`}
          onClick={() => { setTab('arkiv'); setExpandedId(null); }}
        >
          Arkiveret feedback
        </button>
      </div>

      <div className="fv-list">
        {sorted.length === 0 && (
          <div className="fv-empty">
            {tab === 'oversigt' ? 'Ingen aktiv feedback i oversigten.' : 'Ingen arkiveret feedback endnu.'}
          </div>
        )}
        {sorted.map(item => (
          <FeedbackCard
            key={item.id}
            item={item}
            expanded={expandedId === item.id}
            onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
            archived={tab === 'arkiv'}
            onMarkHandled={(v) => store.markHandled(item.id, v)}
            onRootCause={(v) => store.setRootCause(item.id, v)}
          />
        ))}
      </div>
    </div>
  );
}

function FeedbackCard({ item, expanded, onToggle, archived, onMarkHandled, onRootCause }) {
  return (
    <div className={`fv-card ${item.urgent && !archived ? 'urgent' : ''} ${expanded ? 'expanded' : ''}`}>
      {item.urgent && !archived && <div className="fv-card__stripe"/>}
      <div className="fv-card__head" onClick={onToggle}>
        <div className="fv-card__time">{item.createdAt}</div>
        <button className="fv-chevron" aria-label={expanded ? 'Kollaps' : 'Udvid'} onClick={(e)=>{e.stopPropagation(); onToggle();}}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>
        <div className="fv-card__meta">
          {item.urgent && !archived && (
            <span className="fv-haster">! Haster</span>
          )}
          <div className="fv-card__field"><strong>Feedback kategori:</strong> {item.categories.join(', ') || '—'}</div>
          <div className="fv-card__field"><strong>Bruger_ID:</strong> {item.userId}</div>
          <div className="fv-card__field"><strong>Spørgsmål:</strong> "{item.question}"</div>
          {archived && (
            <div className="fv-card__handled-row">
              <span className="fv-card__handled">Håndteret: <span className="fv-check-mini">✓</span></span>
            </div>
          )}
        </div>
      </div>

      {expanded && (
        <div className="fv-card__body">
          <div className="fv-card__section">
            <div className="fv-label">Svar:</div>
            <div className="fv-answer-box">
              {item.answerPreview}
            </div>
          </div>

          <div className="fv-card__section">
            <div className="fv-label">Evt. kommentar fra medarbejder:</div>
            <div className="fv-answer-plain">{item.employeeComment || <span style={{color:'#a8a499', fontStyle:'italic'}}>Ingen kommentar afgivet</span>}</div>
          </div>

          <div className="fv-card__section">
            <div className="fv-label">Kilder anvendt:</div>
            {item.sources.length > 0 ? (
              <ul className="fv-sources">
                {item.sources.map((s, i) => (
                  <li key={i}>
                    <a href="#" onClick={(e)=>e.preventDefault()}>
                      {s.label} <ExternalIcon/>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div style={{color:'#a8a499', fontStyle:'italic', fontSize:12}}>Ingen kilder registreret</div>
            )}
          </div>

          <div className="fv-card__footer">
            <div className="fv-card__footer-left">
              <label className="fv-label fv-inline">
                Årsagskategori:
                <select
                  value={item.rootCause || ''}
                  onChange={(e) => onRootCause(e.target.value)}
                  disabled={archived}
                >
                  <option value="">-Vælg en kategori-</option>
                  <option value="Forkert svar">Forkert svar</option>
                  <option value="Overflødig info">Overflødig info</option>
                  <option value="Delvist korrekt svar">Delvist korrekt svar</option>
                  <option value="Svarer ikke på spørgsmålet">Svarer ikke på spørgsmålet</option>
                  <option value="Uklar brugerprompt">Uklar brugerprompt</option>
                  <option value="Manglende kilder">Manglende kilder</option>
                </select>
              </label>
              <a className="fv-chatlink" href="#" onClick={(e)=>e.preventDefault()}>
                Åben chattråd <ExternalIcon/>
              </a>
            </div>

            <label className="fv-handled-toggle">
              Markér som håndteret:
              <input
                type="checkbox"
                checked={item.handled}
                onChange={(e) => onMarkHandled(e.target.checked)}
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display:'inline', verticalAlign:'middle', marginLeft:4}}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}

window.FeedbackView = FeedbackView;
