// LinkedIn Sync settings / automation view

const SyncView = () => (
  <div style={{ padding: 'var(--page-pad)', maxWidth: 900 }}>
    <div style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 22, fontWeight: 500, margin: 0, color: 'var(--ink)', fontFamily: 'var(--font-display)', letterSpacing: -0.5 }}>
        LinkedIn sync
      </h2>
      <p style={{ fontSize: 13, color: 'var(--muted-fg)', margin: '4px 0 0', maxWidth: 560 }}>
        Pulls every engagement signal from your LinkedIn + Sales Navigator accounts and delivers a single digest at 06:00 SGT. Nothing hits the CRM mid-day — one daily drop.
      </p>
    </div>

    {/* Status card */}
    <div style={{
      padding: 'var(--card-pad)',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      marginBottom: 14,
      display: 'flex', alignItems: 'center', gap: 16,
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 10,
        background: 'color-mix(in oklch, var(--success), transparent 80%)',
        color: 'var(--success-fg)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22,
      }}>✓</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>
          Sync active · next run in 22h 14m
        </div>
        <div style={{ fontSize: 12, color: 'var(--muted-fg)', marginTop: 2, fontFamily: 'var(--font-mono)' }}>
          Last run: 06:00 SGT today · pulled 102 signals in 38 seconds
        </div>
      </div>
      <Button variant="secondary" icon="↻">Run now</Button>
      <Button variant="ghost">Pause</Button>
    </div>

    {/* Schedule */}
    <div style={{
      padding: 'var(--card-pad)',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      marginBottom: 14,
    }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 10 }}>Schedule</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <LabeledField label="Run time" value="06:00"/>
        <LabeledField label="Timezone" value="Asia/Singapore (SGT)"/>
        <LabeledField label="Frequency" value="Every day"/>
        <LabeledField label="Lookback window" value="Last 24 hours"/>
      </div>
    </div>

    {/* Sources */}
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      marginBottom: 14,
      overflow: 'hidden',
    }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
        Connected accounts
      </div>
      {[
        { name: 'LinkedIn', user: '@jonathanyeo', status: 'Connected · authed 14d ago', ok: true },
        { name: 'Sales Navigator', user: 'Team seat · Orbit Software', status: 'Connected · 4 seats active', ok: true },
      ].map((s, i) => (
        <div key={s.name} style={{
          padding: '14px 16px',
          display: 'flex', alignItems: 'center', gap: 12,
          borderTop: i > 0 ? '1px solid var(--border)' : 'none',
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 6,
            background: s.name === 'LinkedIn' ? 'oklch(0.52 0.13 250)' : 'oklch(0.38 0.08 250)',
            color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700,
          }}>
            {s.name === 'LinkedIn' ? 'in' : 'SN'}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{s.name}</div>
            <div style={{ fontSize: 11, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>{s.user} · {s.status}</div>
          </div>
          <Pill tone="success">● active</Pill>
          <Button variant="ghost">Manage</Button>
        </div>
      ))}
    </div>

    {/* Signal types */}
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      overflow: 'hidden',
    }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
        Signals captured
      </div>
      {[
        { type: 'view', label: 'Profile views', on: true },
        { type: 'connection', label: 'Connection requests (sent & accepted)', on: true },
        { type: 'like', label: 'Post likes & reactions', on: true },
        { type: 'comment', label: 'Post comments', on: true },
        { type: 'dm', label: 'Direct messages', on: true },
      ].map((s, i) => (
        <div key={s.type} style={{
          padding: '12px 16px',
          display: 'flex', alignItems: 'center', gap: 12,
          borderTop: i > 0 ? '1px solid var(--border)' : 'none',
        }}>
          <SignalIcon type={s.type} size={14}/>
          <span style={{ fontSize: 13, color: 'var(--ink)', flex: 1 }}>{s.label}</span>
          <Toggle on={s.on}/>
        </div>
      ))}
    </div>
  </div>
);

const LabeledField = ({ label, value }) => (
  <div>
    <div style={{
      fontSize: 10, color: 'var(--muted-fg)',
      textTransform: 'uppercase', letterSpacing: 0.6,
      marginBottom: 4,
    }}>{label}</div>
    <div style={{
      padding: '8px 10px',
      background: 'var(--canvas)',
      border: '1px solid var(--border)',
      borderRadius: 6,
      fontSize: 13, color: 'var(--ink)',
      fontFamily: 'var(--font-mono)',
    }}>{value}</div>
  </div>
);

const Toggle = ({ on }) => (
  <div style={{
    width: 32, height: 18, borderRadius: 9,
    background: on ? 'var(--accent)' : 'var(--chip-bg)',
    position: 'relative',
    transition: 'background 0.15s',
    flexShrink: 0,
  }}>
    <div style={{
      position: 'absolute',
      top: 2, left: on ? 16 : 2,
      width: 14, height: 14, borderRadius: 7,
      background: 'white',
      boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
      transition: 'left 0.15s',
    }}/>
  </div>
);

Object.assign(window, { SyncView });
