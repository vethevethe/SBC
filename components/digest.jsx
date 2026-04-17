// Morning Digest — the 6am SGT landing view

const DigestMetric = ({ label, value, change, tone }) => (
  <div style={{
    padding: 'var(--card-pad)',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    flex: 1,
  }}>
    <div style={{ fontSize: 11, color: 'var(--muted-fg)', textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 500 }}>
      {label}
    </div>
    <div style={{
      fontSize: 28, fontWeight: 500, color: 'var(--ink)',
      fontFamily: 'var(--font-display)',
      letterSpacing: -0.8,
      marginTop: 4,
      lineHeight: 1,
    }}>{value}</div>
    {change && (
      <div style={{
        fontSize: 11, marginTop: 6,
        color: tone === 'up' ? 'var(--success-fg)' : tone === 'down' ? 'var(--danger)' : 'var(--muted-fg)',
        fontFamily: 'var(--font-mono)',
      }}>
        {tone === 'up' ? '↑' : tone === 'down' ? '↓' : '→'} {change}
      </div>
    )}
  </div>
);

const SignalBreakdown = ({ signals }) => (
  <div style={{
    padding: 'var(--card-pad)',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 8,
  }}>
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
      marginBottom: 16,
    }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
        Signal breakdown
      </div>
      <div style={{ fontSize: 11, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>
        last 24h · 06:00 SGT
      </div>
    </div>
    {signals.map((s, i) => {
      const pct = (s.count / Math.max(...signals.map(x => x.count))) * 100;
      return (
        <div key={s.type} style={{
          display: 'grid',
          gridTemplateColumns: '20px 120px 1fr 40px',
          alignItems: 'center',
          gap: 10,
          padding: '8px 0',
          borderTop: i > 0 ? '1px solid var(--border)' : 'none',
        }}>
          <SignalIcon type={s.type} size={12}/>
          <span style={{ fontSize: 12, color: 'var(--ink)' }}>{s.label}</span>
          <div style={{
            height: 6, background: 'var(--chip-bg)',
            borderRadius: 3, overflow: 'hidden',
          }}>
            <div style={{
              width: `${pct}%`, height: '100%',
              background: s.color,
              borderRadius: 3,
            }}/>
          </div>
          <span style={{
            fontSize: 12, fontFamily: 'var(--font-mono)',
            textAlign: 'right', color: 'var(--ink)',
            fontWeight: 500,
          }}>{s.count}</span>
        </div>
      );
    })}
  </div>
);

const HotLeadRow = ({ lead, onOpen }) => (
  <button
    onClick={() => onOpen(lead)}
    style={{
      width: '100%',
      display: 'flex', alignItems: 'center', gap: 12,
      padding: 'var(--row-pad)',
      background: 'transparent',
      border: 'none',
      borderBottom: '1px solid var(--border)',
      cursor: 'pointer',
      textAlign: 'left',
      fontFamily: 'var(--font-ui)',
      transition: 'background 0.1s',
    }}
    onMouseEnter={e => e.currentTarget.style.background = 'var(--nav-hover-bg)'}
    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
  >
    <Avatar name={lead.avatar} color={lead.color} size={32}/>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{lead.name}</span>
        <span style={{ fontSize: 11, color: 'var(--muted-fg)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {lead.title} · {lead.company}
        </span>
      </div>
      <div style={{ fontSize: 12, color: 'var(--muted-fg)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
        <SignalIcon type={lead.signals[0].type} size={10}/>
        <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{lead.lastSignal}</span>
      </div>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
      <FitBar score={lead.fitScore} width={44}/>
      <span style={{ fontSize: 10, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>{lead.lastSignalTime}</span>
    </div>
  </button>
);

const MorningDigest = ({ onOpenLead, onJumpTo }) => {
  const signals = [
    { type: 'view', label: 'Profile views', count: 47, color: 'oklch(0.62 0.06 250)' },
    { type: 'like', label: 'Post likes', count: 31, color: 'oklch(0.62 0.14 25)' },
    { type: 'comment', label: 'Post comments', count: 12, color: 'oklch(0.55 0.13 160)' },
    { type: 'connection', label: 'Accepted connections', count: 8, color: 'oklch(0.58 0.14 250)' },
    { type: 'dm', label: 'DMs received', count: 4, color: 'oklch(0.58 0.13 300)' },
  ];
  const hotLeads = LEADS.filter(l => ['hot', 'inbound'].some(t => l.tags.includes(t))).slice(0, 4);

  return (
    <div style={{ padding: 'var(--page-pad)', maxWidth: 1100 }}>
      {/* Greeting */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
        marginBottom: 28,
      }}>
        <div>
          <div style={{
            fontSize: 11, color: 'var(--accent)', fontWeight: 600,
            letterSpacing: 1, textTransform: 'uppercase',
            fontFamily: 'var(--font-mono)',
          }}>
            ◷ Synced today at 06:00 SGT · 2 min ago
          </div>
          <h1 style={{
            fontSize: 30, fontWeight: 500,
            fontFamily: 'var(--font-display)',
            letterSpacing: -0.8,
            margin: '8px 0 4px',
            color: 'var(--ink)',
          }}>
            Good morning, Jonathan.
          </h1>
          <p style={{ fontSize: 14, color: 'var(--muted-fg)', margin: 0, maxWidth: 560 }}>
            102 new LinkedIn signals overnight from <b style={{ color: 'var(--ink)' }}>67 people</b>. 4 of them look hot — worth replying before standup.
          </p>
        </div>
        <Button variant="secondary" icon="↓">Export digest</Button>
      </div>

      {/* Metrics */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <DigestMetric label="New signals" value="102" change="+24 vs 7d avg" tone="up"/>
        <DigestMetric label="Unique people" value="67" change="+12" tone="up"/>
        <DigestMetric label="Hot leads" value="4" change="same as yesterday"/>
        <DigestMetric label="New prospects (Nav)" value="9" change="+3" tone="up"/>
      </div>

      {/* Two columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <SignalBreakdown signals={signals}/>

        <div style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 8,
          overflow: 'hidden',
        }}>
          <div style={{
            padding: 'var(--card-pad)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            borderBottom: '1px solid var(--border)',
          }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
              🔥 Hot leads this morning
            </div>
            <button onClick={() => onJumpTo('leads')} style={{
              background: 'transparent', border: 'none',
              color: 'var(--accent)', fontSize: 12, cursor: 'pointer',
              fontFamily: 'var(--font-ui)', fontWeight: 500,
            }}>
              All leads →
            </button>
          </div>
          <div>
            {hotLeads.map(l => (
              <HotLeadRow key={l.id} lead={l} onOpen={onOpenLead}/>
            ))}
          </div>
        </div>
      </div>

      {/* Next up */}
      <div style={{
        marginTop: 16,
        padding: 'var(--card-pad)',
        background: 'var(--surface-accent)',
        border: '1px solid color-mix(in oklch, var(--accent), transparent 75%)',
        borderRadius: 8,
        display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 8,
          background: 'var(--accent)',
          color: 'white',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18,
          flexShrink: 0,
        }}>✦</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
            Claude drafted 4 replies for your hot leads
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted-fg)', marginTop: 2 }}>
            Review and send — takes about 6 minutes. One-click send from each lead's drawer.
          </div>
        </div>
        <Button variant="accent" onClick={() => onOpenLead(hotLeads[0])}>
          Review drafts →
        </Button>
      </div>
    </div>
  );
};

Object.assign(window, { MorningDigest });
