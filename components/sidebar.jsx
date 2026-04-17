// Sidebar navigation

const Sidebar = ({ view, setView, counts }) => {
  const sections = [
    {
      label: 'Today',
      items: [
        { id: 'digest', label: 'Morning Digest', icon: '☀', badge: counts.digest },
      ],
    },
    {
      label: 'Inbound',
      items: [
        { id: 'leads', label: 'LinkedIn Leads', icon: '◈', badge: counts.leads },
        { id: 'prospects', label: 'Sales Navigator', icon: '◎', badge: counts.prospects },
      ],
    },
    {
      label: 'Pipeline',
      items: [
        { id: 'pipeline', label: 'Deals', icon: '▰', count: 12 },
        { id: 'accounts', label: 'Accounts', icon: '▤', count: 84 },
      ],
    },
    {
      label: 'Automation',
      items: [
        { id: 'connect', label: 'Connect LinkedIn', icon: '⇌', status: 'setup' },
        { id: 'sync', label: 'LinkedIn Sync', icon: '↻', status: 'active' },
        { id: 'templates', label: 'Templates', icon: '✎' },
      ],
    },
  ];

  return (
    <aside style={{
      width: 240,
      background: 'var(--sidebar-bg)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      flexShrink: 0,
      height: '100vh',
      position: 'sticky', top: 0,
    }}>
      {/* Workspace switcher */}
      <div style={{
        padding: '16px 14px',
        borderBottom: '1px solid var(--border)',
      }}>
        <Logo />
        <div style={{
          marginTop: 12,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '6px 8px',
          borderRadius: 6,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          fontSize: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{
              width: 16, height: 16, borderRadius: 3,
              background: 'oklch(0.7 0.1 30)',
              color: 'white', fontSize: 10, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>O</div>
            <span style={{ fontWeight: 500, color: 'var(--ink)' }}>Orbit Software</span>
          </div>
          <span style={{ color: 'var(--muted-fg)', fontSize: 10 }}>▾</span>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px', overflow: 'auto' }}>
        {sections.map(section => (
          <div key={section.label} style={{ marginBottom: 16 }}>
            <div style={{
              padding: '4px 8px',
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: 0.8,
              textTransform: 'uppercase',
              color: 'var(--muted-fg)',
            }}>{section.label}</div>
            {section.items.map(item => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  style={{
                    width: '100%',
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: 'var(--nav-pad)',
                    borderRadius: 6,
                    border: 'none',
                    background: active ? 'var(--nav-active-bg)' : 'transparent',
                    color: active ? 'var(--ink)' : 'var(--muted-fg)',
                    fontWeight: active ? 500 : 400,
                    fontSize: 13,
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontFamily: 'var(--font-ui)',
                    transition: 'background 0.1s',
                    marginTop: 1,
                  }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--nav-hover-bg)'; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
                >
                  <span style={{ width: 16, textAlign: 'center', color: active ? 'var(--accent)' : 'var(--muted-fg)' }}>{item.icon}</span>
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.badge != null && item.badge > 0 && (
                    <span style={{
                      padding: '0 6px', borderRadius: 10,
                      background: active ? 'var(--accent)' : 'var(--chip-bg)',
                      color: active ? 'white' : 'var(--muted-fg)',
                      fontSize: 10, fontWeight: 600,
                      fontFamily: 'var(--font-mono)',
                      minWidth: 18, textAlign: 'center',
                    }}>{item.badge}</span>
                  )}
                  {item.count != null && (
                    <span style={{
                      fontSize: 11, color: 'var(--muted-fg)',
                      fontFamily: 'var(--font-mono)',
                    }}>{item.count}</span>
                  )}
                  {item.status === 'active' && (
                    <span style={{
                      width: 6, height: 6, borderRadius: 3,
                      background: 'var(--success)',
                      boxShadow: '0 0 0 3px color-mix(in oklch, var(--success), transparent 85%)',
                    }}/>
                  )}
                  {item.status === 'setup' && (
                    <span style={{
                      width: 6, height: 6, borderRadius: 3,
                      background: 'var(--accent)',
                      boxShadow: '0 0 0 3px color-mix(in oklch, var(--accent), transparent 85%)',
                    }}/>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User */}
      <div style={{
        padding: '10px 12px',
        borderTop: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <Avatar name="JY" color="oklch(0.65 0.13 240)" size={26}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Jonathan Yeo</div>
          <div style={{ fontSize: 10, color: 'var(--muted-fg)' }}>Admin · SGT</div>
        </div>
        <span style={{ color: 'var(--muted-fg)', fontSize: 14 }}>⚙</span>
      </div>
    </aside>
  );
};

Object.assign(window, { Sidebar });
