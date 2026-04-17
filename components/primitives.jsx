// Shared UI primitives for SmallBizController

const Logo = ({ size = 20 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <div style={{
      width: size, height: size,
      borderRadius: 5,
      background: 'var(--accent)',
      position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'white', fontWeight: 700, fontSize: size * 0.55,
      fontFamily: 'var(--font-mono)',
    }}>
      <div style={{
        position: 'absolute', inset: 2,
        borderRadius: 3,
        border: '1.5px solid rgba(255,255,255,0.35)',
      }} />
      <span style={{ position: 'relative' }}>sb</span>
    </div>
    <div style={{ fontWeight: 600, fontSize: 14, letterSpacing: -0.2, color: 'var(--ink)' }}>
      SmallBizController
    </div>
  </div>
);

const Avatar = ({ name, color, size = 32, status }) => (
  <div style={{
    width: size, height: size,
    borderRadius: '50%',
    background: color || 'oklch(0.75 0.04 250)',
    color: 'white',
    display: 'inline-flex',
    alignItems: 'center', justifyContent: 'center',
    fontSize: size * 0.38, fontWeight: 600,
    fontFamily: 'var(--font-ui)',
    flexShrink: 0,
    position: 'relative',
    letterSpacing: 0.2,
  }}>
    {name}
    {status && (
      <div style={{
        position: 'absolute', bottom: -1, right: -1,
        width: size * 0.35, height: size * 0.35,
        borderRadius: '50%',
        background: status === 'new' ? 'var(--success)' : 'var(--muted-fg)',
        border: '2px solid var(--canvas)',
      }}/>
    )}
  </div>
);

const Pill = ({ children, tone = 'neutral', style = {} }) => {
  const tones = {
    neutral: { bg: 'var(--chip-bg)', fg: 'var(--muted-fg)', bd: 'var(--border)' },
    hot: { bg: 'color-mix(in oklch, var(--danger), transparent 88%)', fg: 'var(--danger)', bd: 'color-mix(in oklch, var(--danger), transparent 75%)' },
    warm: { bg: 'color-mix(in oklch, var(--warning), transparent 88%)', fg: 'var(--warning-fg)', bd: 'color-mix(in oklch, var(--warning), transparent 75%)' },
    accent: { bg: 'color-mix(in oklch, var(--accent), transparent 88%)', fg: 'var(--accent)', bd: 'color-mix(in oklch, var(--accent), transparent 75%)' },
    success: { bg: 'color-mix(in oklch, var(--success), transparent 88%)', fg: 'var(--success-fg)', bd: 'color-mix(in oklch, var(--success), transparent 75%)' },
  };
  const t = tones[tone];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 8px', borderRadius: 999,
      background: t.bg, color: t.fg,
      border: `1px solid ${t.bd}`,
      fontSize: 11, fontWeight: 500,
      fontFamily: 'var(--font-ui)',
      letterSpacing: 0.1,
      whiteSpace: 'nowrap',
      ...style,
    }}>
      {children}
    </span>
  );
};

const SignalIcon = ({ type, size = 14 }) => {
  const map = {
    view: { glyph: '◎', color: 'oklch(0.62 0.06 250)' },
    like: { glyph: '♥', color: 'oklch(0.62 0.14 25)' },
    comment: { glyph: '❝', color: 'oklch(0.55 0.13 160)' },
    connection: { glyph: '⇌', color: 'oklch(0.58 0.14 250)' },
    dm: { glyph: '✉', color: 'oklch(0.58 0.13 300)' },
  };
  const m = map[type] || map.view;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      width: size + 8, height: size + 8,
      borderRadius: 6,
      background: `color-mix(in oklch, ${m.color}, transparent 88%)`,
      color: m.color,
      fontSize: size,
      flexShrink: 0,
    }}>{m.glyph}</span>
  );
};

const FitBar = ({ score, width = 40 }) => {
  const color = score >= 90 ? 'var(--success)' : score >= 80 ? 'var(--accent)' : score >= 70 ? 'var(--warning)' : 'var(--muted-fg)';
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <div style={{
        width, height: 4,
        background: 'var(--chip-bg)',
        borderRadius: 2,
        overflow: 'hidden',
      }}>
        <div style={{
          width: `${score}%`, height: '100%',
          background: color,
          borderRadius: 2,
        }}/>
      </div>
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        fontWeight: 500,
        color: 'var(--ink)',
        minWidth: 22,
      }}>{score}</span>
    </div>
  );
};

const Button = ({ children, variant = 'ghost', onClick, icon, style = {}, ...rest }) => {
  const variants = {
    primary: {
      background: 'var(--ink)', color: 'var(--canvas)',
      border: '1px solid var(--ink)',
    },
    accent: {
      background: 'var(--accent)', color: 'white',
      border: '1px solid var(--accent)',
    },
    secondary: {
      background: 'var(--surface)', color: 'var(--ink)',
      border: '1px solid var(--border)',
    },
    ghost: {
      background: 'transparent', color: 'var(--muted-fg)',
      border: '1px solid transparent',
    },
  };
  return (
    <button onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: 'var(--btn-pad)',
      borderRadius: 6,
      fontSize: 13, fontWeight: 500,
      fontFamily: 'var(--font-ui)',
      cursor: 'pointer',
      transition: 'background 0.15s, border-color 0.15s',
      whiteSpace: 'nowrap',
      ...variants[variant],
      ...style,
    }} {...rest}>
      {icon && <span style={{ fontSize: 13, opacity: 0.85 }}>{icon}</span>}
      {children}
    </button>
  );
};

const KBD = ({ children }) => (
  <kbd style={{
    display: 'inline-block',
    padding: '1px 5px',
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    background: 'var(--chip-bg)',
    border: '1px solid var(--border)',
    borderRadius: 3,
    color: 'var(--muted-fg)',
    lineHeight: 1.4,
  }}>{children}</kbd>
);

Object.assign(window, { Logo, Avatar, Pill, SignalIcon, FitBar, Button, KBD });
