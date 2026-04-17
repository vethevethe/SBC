// LinkedIn Leads view — inbox, table, or kanban

const LeadInboxRow = ({ lead, selected, onClick, onOpen }) => (
  <div
    onClick={() => onOpen(lead)}
    style={{
      display: 'grid',
      gridTemplateColumns: '20px 36px 1fr 180px 60px 80px 40px',
      alignItems: 'center',
      gap: 12,
      padding: 'var(--row-pad)',
      borderBottom: '1px solid var(--border)',
      background: selected ? 'var(--nav-active-bg)' : 'transparent',
      cursor: 'pointer',
      fontFamily: 'var(--font-ui)',
      transition: 'background 0.1s',
    }}
    onMouseEnter={e => { if (!selected) e.currentTarget.style.background = 'var(--nav-hover-bg)'; }}
    onMouseLeave={e => { if (!selected) e.currentTarget.style.background = 'transparent'; }}
  >
    <input type="checkbox" onClick={e => e.stopPropagation()} style={{ accentColor: 'var(--accent)' }}/>
    <Avatar name={lead.avatar} color={lead.color} size={30}/>
    <div style={{ minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{lead.name}</span>
        {lead.tags.includes('hot') && <Pill tone="hot">🔥 Hot</Pill>}
        {lead.tags.includes('inbound') && <Pill tone="success">Inbound</Pill>}
        {lead.tags.includes('warm') && <Pill tone="warm">Warm</Pill>}
      </div>
      <div style={{ fontSize: 11, color: 'var(--muted-fg)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {lead.title} · {lead.company} · {lead.location}
      </div>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
      <SignalIcon type={lead.signals[0].type} size={11}/>
      <span style={{ fontSize: 12, color: 'var(--muted-fg)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {lead.lastSignal}
      </span>
    </div>
    <FitBar score={lead.fitScore} width={36}/>
    <span style={{ fontSize: 11, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)', textAlign: 'right' }}>
      {lead.lastSignalTime}
    </span>
    <span style={{ fontSize: 11, color: 'var(--muted-fg)', textAlign: 'center' }}>
      {lead.source === 'Sales Navigator' ? 'NAV' : 'LI'}
    </span>
  </div>
);

const LeadInbox = ({ leads, onOpen, filter, setFilter }) => {
  const filters = [
    { id: 'all', label: 'All', count: leads.length },
    { id: 'hot', label: 'Hot', count: leads.filter(l => l.tags.includes('hot')).length },
    { id: 'inbound', label: 'Replied to me', count: leads.filter(l => l.tags.includes('inbound')).length },
    { id: 'connected', label: 'Newly connected', count: leads.filter(l => l.stage === 'connected').length },
    { id: 'lurking', label: 'Silent viewers', count: leads.filter(l => l.stage === 'lurking').length },
  ];

  const shown = filter === 'all' ? leads
    : filter === 'hot' ? leads.filter(l => l.tags.includes('hot'))
    : filter === 'inbound' ? leads.filter(l => l.tags.includes('inbound'))
    : filter === 'connected' ? leads.filter(l => l.stage === 'connected')
    : filter === 'lurking' ? leads.filter(l => l.stage === 'lurking')
    : leads;

  return (
    <>
      <div style={{
        display: 'flex', gap: 4, padding: '0 20px',
        borderBottom: '1px solid var(--border)',
      }}>
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            style={{
              padding: '10px 12px',
              background: 'transparent',
              border: 'none',
              borderBottom: filter === f.id ? '2px solid var(--ink)' : '2px solid transparent',
              color: filter === f.id ? 'var(--ink)' : 'var(--muted-fg)',
              fontSize: 13,
              fontWeight: filter === f.id ? 500 : 400,
              cursor: 'pointer',
              fontFamily: 'var(--font-ui)',
              display: 'flex', alignItems: 'center', gap: 6,
              marginBottom: -1,
            }}
          >
            {f.label}
            <span style={{
              fontSize: 10, padding: '1px 6px', borderRadius: 999,
              background: 'var(--chip-bg)', color: 'var(--muted-fg)',
              fontFamily: 'var(--font-mono)', fontWeight: 500,
            }}>{f.count}</span>
          </button>
        ))}
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '20px 36px 1fr 180px 60px 80px 40px',
        gap: 12,
        padding: '8px 20px',
        borderBottom: '1px solid var(--border)',
        fontSize: 10,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
        color: 'var(--muted-fg)',
        fontWeight: 500,
        background: 'var(--surface)',
      }}>
        <div/>
        <div/>
        <div>Person</div>
        <div>Last signal</div>
        <div>Fit</div>
        <div style={{ textAlign: 'right' }}>When</div>
        <div style={{ textAlign: 'center' }}>Src</div>
      </div>
      <div>
        {shown.map(l => (
          <LeadInboxRow key={l.id} lead={l} onOpen={onOpen}/>
        ))}
      </div>
    </>
  );
};

const KanbanColumn = ({ title, leads, color, onOpen }) => (
  <div style={{
    flex: 1, minWidth: 240,
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    display: 'flex', flexDirection: 'column',
    maxHeight: 'calc(100vh - 180px)',
  }}>
    <div style={{
      padding: '10px 12px',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', gap: 8,
    }}>
      <div style={{ width: 8, height: 8, borderRadius: 4, background: color }}/>
      <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>{title}</span>
      <span style={{ fontSize: 11, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)', marginLeft: 'auto' }}>
        {leads.length}
      </span>
    </div>
    <div style={{ padding: 8, overflow: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
      {leads.map(l => (
        <div
          key={l.id}
          onClick={() => onOpen(l)}
          style={{
            padding: 10, borderRadius: 6,
            background: 'var(--canvas)',
            border: '1px solid var(--border)',
            cursor: 'pointer',
            transition: 'border-color 0.1s',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Avatar name={l.avatar} color={l.color} size={24}/>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink)' }}>{l.name}</div>
              <div style={{ fontSize: 10, color: 'var(--muted-fg)' }}>{l.company}</div>
            </div>
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted-fg)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <SignalIcon type={l.signals[0].type} size={10}/>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.lastSignal}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <FitBar score={l.fitScore} width={30}/>
            <span style={{ fontSize: 10, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>{l.lastSignalTime}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const LeadsKanban = ({ leads, onOpen }) => {
  const cols = [
    { title: 'Lurking', key: 'lurking', color: 'oklch(0.7 0.04 250)' },
    { title: 'Engaged', key: 'engaged', color: 'oklch(0.62 0.14 25)' },
    { title: 'Connected', key: 'connected', color: 'oklch(0.58 0.14 250)' },
    { title: 'Replied', key: 'replied', color: 'var(--success)' },
  ];
  return (
    <div style={{ padding: '16px 20px', display: 'flex', gap: 12, overflowX: 'auto' }}>
      {cols.map(c => (
        <KanbanColumn
          key={c.key}
          title={c.title}
          color={c.color}
          leads={leads.filter(l => l.stage === c.key)}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
};

const LeadsTable = ({ leads, onOpen }) => (
  <div style={{ padding: '0 20px' }}>
    <table style={{
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 12,
      fontFamily: 'var(--font-ui)',
    }}>
      <thead>
        <tr style={{
          textAlign: 'left',
          fontSize: 10, textTransform: 'uppercase',
          letterSpacing: 0.8, color: 'var(--muted-fg)',
        }}>
          {['Name','Title','Company','Industry','Location','Fit','Signals 24h','Stage','Source'].map(h => (
            <th key={h} style={{ padding: '10px 8px', borderBottom: '1px solid var(--border)', fontWeight: 500 }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {leads.map(l => (
          <tr
            key={l.id}
            onClick={() => onOpen(l)}
            style={{ cursor: 'pointer', borderBottom: '1px solid var(--border)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--nav-hover-bg)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <td style={{ padding: '10px 8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Avatar name={l.avatar} color={l.color} size={22}/>
                <span style={{ fontWeight: 500, color: 'var(--ink)' }}>{l.name}</span>
              </div>
            </td>
            <td style={{ padding: '10px 8px', color: 'var(--muted-fg)' }}>{l.title}</td>
            <td style={{ padding: '10px 8px', color: 'var(--ink)' }}>{l.company}</td>
            <td style={{ padding: '10px 8px', color: 'var(--muted-fg)' }}>{l.industry}</td>
            <td style={{ padding: '10px 8px', color: 'var(--muted-fg)' }}>{l.location}</td>
            <td style={{ padding: '10px 8px' }}><FitBar score={l.fitScore} width={30}/></td>
            <td style={{ padding: '10px 8px' }}>
              <div style={{ display: 'flex', gap: 3 }}>
                {l.signals.slice(0, 4).map((s, i) => <SignalIcon key={i} type={s.type} size={10}/>)}
              </div>
            </td>
            <td style={{ padding: '10px 8px' }}>
              <Pill tone={l.stage === 'replied' ? 'success' : l.stage === 'engaged' ? 'warm' : 'neutral'}>
                {l.stage}
              </Pill>
            </td>
            <td style={{ padding: '10px 8px', fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--muted-fg)' }}>
              {l.source === 'Sales Navigator' ? 'NAV' : 'LI'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const LeadsView = ({ onOpen, layout, setLayout }) => {
  const [filter, setFilter] = React.useState('all');

  return (
    <div>
      <div style={{
        padding: '16px 20px',
        display: 'flex', alignItems: 'center', gap: 12,
        borderBottom: '1px solid var(--border)',
      }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 500, margin: 0, color: 'var(--ink)', fontFamily: 'var(--font-display)', letterSpacing: -0.3 }}>
            LinkedIn Leads
          </h2>
          <div style={{ fontSize: 11, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
            Auto-synced at 06:00 SGT · Next: tomorrow 06:00
          </div>
        </div>
        <div style={{ flex: 1 }}/>
        {/* Layout toggle */}
        <div style={{
          display: 'flex', padding: 2,
          background: 'var(--chip-bg)',
          borderRadius: 6,
          gap: 1,
        }}>
          {['inbox', 'table', 'kanban'].map(opt => (
            <button
              key={opt}
              onClick={() => setLayout(opt)}
              style={{
                padding: '4px 10px', borderRadius: 4,
                border: 'none',
                background: layout === opt ? 'var(--surface)' : 'transparent',
                boxShadow: layout === opt ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
                color: layout === opt ? 'var(--ink)' : 'var(--muted-fg)',
                fontSize: 12, fontWeight: 500,
                cursor: 'pointer',
                fontFamily: 'var(--font-ui)',
                textTransform: 'capitalize',
              }}
            >{opt}</button>
          ))}
        </div>
        <Button variant="secondary" icon="⚐">Filter</Button>
        <Button variant="secondary" icon="↓">Export</Button>
      </div>
      {layout === 'inbox' && <LeadInbox leads={LEADS} onOpen={onOpen} filter={filter} setFilter={setFilter}/>}
      {layout === 'table' && <LeadsTable leads={LEADS} onOpen={onOpen}/>}
      {layout === 'kanban' && <LeadsKanban leads={LEADS} onOpen={onOpen}/>}
    </div>
  );
};

Object.assign(window, { LeadsView });
