// Sales Navigator — filters + AI-scored prospects

const FilterPill = ({ label, value, onRemove }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '4px 6px 4px 10px',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 6,
    fontSize: 12,
    fontFamily: 'var(--font-ui)',
  }}>
    <span style={{ color: 'var(--muted-fg)' }}>{label}:</span>
    <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{value}</span>
    {onRemove && (
      <button onClick={onRemove} style={{
        background: 'transparent', border: 'none',
        color: 'var(--muted-fg)', cursor: 'pointer',
        fontSize: 12, padding: '0 2px',
      }}>✕</button>
    )}
  </div>
);

const ProspectCard = ({ prospect, onOpen }) => {
  const intentColor = {
    high: 'var(--success)',
    medium: 'var(--warning)',
    low: 'var(--muted-fg)',
  }[prospect.intent];
  const intentLabel = {
    high: 'High intent',
    medium: 'Medium intent',
    low: 'Low intent',
  }[prospect.intent];

  return (
    <div style={{
      padding: 'var(--card-pad)',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 8,
      display: 'flex', gap: 14,
      transition: 'border-color 0.15s, box-shadow 0.15s',
      cursor: 'pointer',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'var(--accent)';
        e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <Avatar name={prospect.avatar} color={prospect.color} size={40}/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)' }}>{prospect.name}</span>
          <span style={{ fontSize: 12, color: 'var(--muted-fg)' }}>
            {prospect.title} · {prospect.company}
          </span>
        </div>
        <div style={{
          fontSize: 11, color: 'var(--muted-fg)',
          fontFamily: 'var(--font-mono)', marginTop: 2,
        }}>
          {prospect.employees} employees · {prospect.location}
        </div>

        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {prospect.matchReasons.map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ color: 'var(--success-fg)', fontSize: 10 }}>✓</span>
              <span style={{ fontSize: 12, color: 'var(--ink)' }}>{r}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'flex-end', justifyContent: 'space-between',
        gap: 8, minWidth: 110,
      }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontSize: 11, color: 'var(--muted-fg)',
            textTransform: 'uppercase', letterSpacing: 0.6,
          }}>Fit</div>
          <div style={{
            fontSize: 22, fontWeight: 500, color: 'var(--ink)',
            fontFamily: 'var(--font-display)', letterSpacing: -0.5,
            lineHeight: 1,
          }}>{prospect.fitScore}</div>
          <div style={{ marginTop: 4 }}>
            <FitBar score={prospect.fitScore} width={70}/>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <div style={{ width: 6, height: 6, borderRadius: 3, background: intentColor }}/>
          <span style={{ fontSize: 10, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>{intentLabel}</span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <Button variant="secondary" style={{ padding: '4px 8px', fontSize: 11 }}>Save</Button>
          <Button variant="primary" style={{ padding: '4px 10px', fontSize: 11 }}>Connect</Button>
        </div>
      </div>
    </div>
  );
};

const ProspectsView = () => {
  const [aiScoring, setAiScoring] = React.useState(true);
  const [minScore, setMinScore] = React.useState(80);

  const filtered = PROSPECTS.filter(p => p.fitScore >= minScore);

  return (
    <div>
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: 18, fontWeight: 500, margin: 0, color: 'var(--ink)', fontFamily: 'var(--font-display)', letterSpacing: -0.3 }}>
              Sales Navigator prospecting
            </h2>
            <div style={{ fontSize: 12, color: 'var(--muted-fg)', marginTop: 3 }}>
              Finds people showing intent signals that match your ICP — beyond your immediate network.
            </div>
          </div>
          <Button variant="accent" icon="+">New search</Button>
        </div>

        {/* Filter chips */}
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: 0.6, marginRight: 4 }}>
            Filters
          </span>
          <FilterPill label="Titles" value="VP / Head / Dir of Sales, RevOps, Ops"/>
          <FilterPill label="Company size" value="20–500"/>
          <FilterPill label="Industry" value="SaaS, Logistics, Retail"/>
          <FilterPill label="Geography" value="SEA"/>
          <FilterPill label="Posted about" value="CRM, HubSpot, Salesforce"/>
          <button style={{
            padding: '4px 10px',
            background: 'transparent',
            border: '1px dashed var(--border)',
            borderRadius: 6,
            color: 'var(--muted-fg)',
            fontSize: 12,
            cursor: 'pointer',
            fontFamily: 'var(--font-ui)',
          }}>+ Add filter</button>
        </div>

        {/* AI scoring toggle */}
        <div style={{
          marginTop: 14,
          padding: '10px 14px',
          background: 'var(--surface-accent)',
          border: '1px solid color-mix(in oklch, var(--accent), transparent 75%)',
          borderRadius: 8,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: 6,
            background: 'var(--accent)',
            color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, flexShrink: 0,
          }}>✦</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>
              AI fit scoring — {aiScoring ? 'on' : 'off'}
            </div>
            <div style={{ fontSize: 11, color: 'var(--muted-fg)', marginTop: 1 }}>
              Claude reads each profile + recent posts and scores likelihood to buy. Trained on your 12 closed deals.
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 11, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>Min score</span>
            <input
              type="range" min="50" max="100" value={minScore}
              onChange={e => setMinScore(+e.target.value)}
              style={{ width: 80, accentColor: 'var(--accent)' }}
            />
            <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--ink)', minWidth: 22, fontWeight: 500 }}>{minScore}</span>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
              <input
                type="checkbox" checked={aiScoring}
                onChange={e => setAiScoring(e.target.checked)}
                style={{ accentColor: 'var(--accent)' }}
              />
              <span style={{ fontSize: 12, color: 'var(--ink)' }}>On</span>
            </label>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 20px' }}>
        <div style={{
          display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
          marginBottom: 12,
        }}>
          <div style={{ fontSize: 12, color: 'var(--muted-fg)' }}>
            <b style={{ color: 'var(--ink)' }}>{filtered.length}</b> prospects match · sorted by fit score
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>
            Refreshed 06:00 SGT
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map(p => <ProspectCard key={p.id} prospect={p}/>)}
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { ProspectsView });
