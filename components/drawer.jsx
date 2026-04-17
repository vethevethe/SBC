// Lead detail drawer — signals, AI reply draft, company intel

const LeadDrawer = ({ lead, onClose }) => {
  const [draft, setDraft] = React.useState('');
  const [sending, setSending] = React.useState(false);

  React.useEffect(() => {
    if (!lead) return;
    const drafts = {
      l1: "Hi Priya — appreciate the comment. Multi-warehouse SKUs are actually where we spent the last 6 months. Happy to walk you through how Kaya could map your current HubSpot fields in under an hour. Thursday afternoon SGT work for a 20-min call?",
      l2: "Hey Marcus — thanks for the connect. Saw you're hiring Head of Ops — we built SmallBizController specifically for 10-person studios juggling client pipelines. Worth 15 mins to show you how Bricklane could ditch the Pipedrive+sheets combo?",
      l3: "Aisha — thanks for the note. The RentalHub rollout is actually one of the closer analogs I've seen to Medan's field-team setup. I can send over the unredacted case study and set up 20 mins if it's useful. What does your Thursday look like?",
      l4: "Hi Daniel — noticed you've dropped by a few times this week. If it's useful, I've been writing about the exact migration path off HubSpot for healthtech companies your size. Want me to send over the thread?",
      l5: "Sarah — the 🙏 made me smile. If you're still running leads out of Notion, we built a Notion importer last month that keeps your existing structure. Free to chat Wednesday?",
      l6: "Raj — welcome aboard. Stackframe's enterprise-tier launch is exciting. For your SMB motion we've helped 3 similar teams split workflows between Salesforce (upmarket) and us (SMB). Want a 20-min walkthrough?",
      l7: "Hi Elena — thanks for checking out the profile. If you'd like, I can send over our one-pager on Harborline-sized maritime teams and we can take it from there.",
    };
    setDraft(drafts[lead.id] || '');
  }, [lead?.id]);

  if (!lead) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0, right: 0, bottom: 0,
      width: 520,
      background: 'var(--canvas)',
      borderLeft: '1px solid var(--border)',
      boxShadow: '-8px 0 24px rgba(0,0,0,0.06)',
      display: 'flex', flexDirection: 'column',
      zIndex: 100,
      fontFamily: 'var(--font-ui)',
      animation: 'slideInRight 0.2s ease-out',
    }}>
      {/* Header */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'flex-start', gap: 12,
      }}>
        <Avatar name={lead.avatar} color={lead.color} size={44}/>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h3 style={{ fontSize: 16, fontWeight: 500, margin: 0, color: 'var(--ink)' }}>{lead.name}</h3>
            {lead.tags.includes('hot') && <Pill tone="hot">🔥 Hot</Pill>}
            {lead.tags.includes('inbound') && <Pill tone="success">Inbound</Pill>}
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted-fg)', marginTop: 2 }}>
            {lead.title} at {lead.company}
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted-fg)', marginTop: 4, fontFamily: 'var(--font-mono)' }}>
            {lead.location} · {lead.industry} · {lead.companySize} employees
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'transparent', border: 'none',
            color: 'var(--muted-fg)', fontSize: 18,
            cursor: 'pointer', padding: 4,
          }}
        >✕</button>
      </div>

      {/* Fit score banner */}
      <div style={{
        padding: '10px 20px',
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 16,
      }}>
        <div>
          <div style={{ fontSize: 10, color: 'var(--muted-fg)', textTransform: 'uppercase', letterSpacing: 0.6 }}>Fit score</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 2 }}>
            <span style={{ fontSize: 24, fontWeight: 500, color: 'var(--ink)', fontFamily: 'var(--font-display)' }}>{lead.fitScore}</span>
            <span style={{ fontSize: 11, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>/100</span>
          </div>
        </div>
        <div style={{ width: 1, height: 30, background: 'var(--border)' }}/>
        <div>
          <div style={{ fontSize: 10, color: 'var(--muted-fg)', textTransform: 'uppercase', letterSpacing: 0.6 }}>Source</div>
          <div style={{ fontSize: 13, color: 'var(--ink)', marginTop: 2 }}>{lead.source}</div>
        </div>
        <div style={{ width: 1, height: 30, background: 'var(--border)' }}/>
        <div>
          <div style={{ fontSize: 10, color: 'var(--muted-fg)', textTransform: 'uppercase', letterSpacing: 0.6 }}>Stage</div>
          <div style={{ fontSize: 13, color: 'var(--ink)', marginTop: 2, textTransform: 'capitalize' }}>{lead.stage}</div>
        </div>
        <div style={{ flex: 1 }}/>
        <Button variant="ghost" icon="↗" style={{ fontSize: 12 }}>LinkedIn</Button>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* AI Reply */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <div style={{
              width: 20, height: 20, borderRadius: 5,
              background: 'var(--accent)',
              color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 700,
            }}>✦</div>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>Drafted reply</span>
            <span style={{ fontSize: 10, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>
              Claude · based on {lead.signals[0].type === 'comment' ? 'their comment' : 'recent signals'}
            </span>
          </div>
          <textarea
            value={draft}
            onChange={e => setDraft(e.target.value)}
            style={{
              width: '100%',
              minHeight: 110,
              padding: 12,
              border: '1px solid var(--border)',
              borderRadius: 6,
              background: 'var(--surface)',
              fontFamily: 'var(--font-ui)',
              fontSize: 13,
              color: 'var(--ink)',
              resize: 'vertical',
              lineHeight: 1.5,
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          <div style={{ display: 'flex', gap: 8, marginTop: 10, alignItems: 'center' }}>
            <Button
              variant="accent"
              onClick={() => { setSending(true); setTimeout(() => setSending(false), 900); }}
            >
              {sending ? 'Sending…' : 'Send on LinkedIn'}
            </Button>
            <Button variant="secondary" icon="↻">Regenerate</Button>
            <Button variant="ghost">Shorter</Button>
            <Button variant="ghost">Warmer</Button>
          </div>
        </div>

        {/* Company intel */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>Company intel</span>
            <span style={{ fontSize: 10, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>
              extracted from profile · updated 2h ago
            </span>
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            <IntelRow label="About" value={lead.intel.companyDesc}/>
            <IntelRow label="Recent news" value={lead.intel.recentNews}/>
            <IntelRow label="Tech stack" value={
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                {lead.intel.tech.map(t => <Pill key={t}>{t}</Pill>)}
              </div>
            }/>
            <IntelRow label="Pain signals" value={lead.intel.painPoints} highlight/>
          </div>
        </div>

        {/* Timeline */}
        <div style={{ padding: '16px 20px' }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)', marginBottom: 12 }}>
            Signal timeline ({lead.signals.length})
          </div>
          <div style={{ position: 'relative', paddingLeft: 14 }}>
            <div style={{
              position: 'absolute', left: 10, top: 6, bottom: 6,
              width: 1, background: 'var(--border)',
            }}/>
            {lead.signals.map((s, i) => (
              <div key={i} style={{
                position: 'relative',
                paddingLeft: 18,
                paddingBottom: i < lead.signals.length - 1 ? 14 : 0,
              }}>
                <div style={{
                  position: 'absolute', left: -2, top: 2,
                  width: 8, height: 8, borderRadius: 4,
                  background: 'var(--canvas)',
                  border: '2px solid var(--accent)',
                }}/>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <SignalIcon type={s.type} size={10}/>
                  <span style={{ fontSize: 11, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>
                    {s.time}
                  </span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--ink)', lineHeight: 1.45 }}>
                  {s.text}
                </div>
                {s.post && (
                  <div style={{
                    fontSize: 11, color: 'var(--muted-fg)',
                    marginTop: 3, paddingLeft: 8,
                    borderLeft: '2px solid var(--border)',
                  }}>
                    on "{s.post}"
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const IntelRow = ({ label, value, highlight }) => (
  <div>
    <div style={{
      fontSize: 10, color: 'var(--muted-fg)',
      textTransform: 'uppercase', letterSpacing: 0.6,
      marginBottom: 3,
    }}>{label}</div>
    <div style={{
      fontSize: 12, color: 'var(--ink)',
      lineHeight: 1.5,
      ...(highlight ? {
        padding: 8,
        background: 'var(--surface-accent)',
        borderRadius: 4,
        borderLeft: '2px solid var(--accent)',
      } : {}),
    }}>{value}</div>
  </div>
);

Object.assign(window, { LeadDrawer });
