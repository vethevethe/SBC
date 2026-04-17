// LinkedIn OAuth flow — multi-step connection
// States: disconnected → linkedin_consent → authorizing → nav_consent → success → first_sync → done

const AuthStep = ({ step, label, state }) => {
  const colors = {
    done: { bg: 'var(--success)', fg: 'white', border: 'var(--success)' },
    active: { bg: 'var(--accent)', fg: 'white', border: 'var(--accent)' },
    pending: { bg: 'var(--chip-bg)', fg: 'var(--muted-fg)', border: 'var(--border)' },
  };
  const c = colors[state];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{
        width: 22, height: 22, borderRadius: 11,
        background: c.bg, color: c.fg,
        border: `1.5px solid ${c.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 600,
        flexShrink: 0,
      }}>
        {state === 'done' ? '✓' : step}
      </div>
      <span style={{
        fontSize: 12,
        color: state === 'pending' ? 'var(--muted-fg)' : 'var(--ink)',
        fontWeight: state === 'active' ? 500 : 400,
      }}>{label}</span>
    </div>
  );
};

const StepRail = ({ current }) => {
  const steps = [
    { key: 'linkedin', label: 'Connect LinkedIn' },
    { key: 'nav', label: 'Connect Sales Navigator' },
    { key: 'sync', label: 'First sync' },
  ];
  const activeIdx = { disconnected: 0, linkedin_consent: 0, authorizing: 0, linkedin_done: 0, nav_consent: 1, nav_authorizing: 1, success: 2, first_sync: 2, done: 3 }[current] ?? 0;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {steps.map((s, i) => (
        <React.Fragment key={s.key}>
          <AuthStep
            step={i + 1}
            label={s.label}
            state={i < activeIdx ? 'done' : i === activeIdx ? 'active' : 'pending'}
          />
          {i < steps.length - 1 && (
            <div style={{
              width: 24, height: 1,
              background: i < activeIdx ? 'var(--success)' : 'var(--border)',
            }}/>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// "LinkedIn" here is a GENERIC OAuth provider — not recreating LinkedIn's actual UI.
// The brand shown is "in.connect" — an original name.
const OAuthConsentModal = ({ provider, scopes, onCancel, onAllow }) => (
  <div style={{
    position: 'fixed', inset: 0,
    background: 'rgba(20,20,30,0.5)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 500,
    animation: 'fadeIn 0.2s ease-out',
    backdropFilter: 'blur(4px)',
  }}>
    <div style={{
      width: 440,
      background: 'white',
      borderRadius: 12,
      boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
      overflow: 'hidden',
      fontFamily: 'var(--font-ui)',
      animation: 'slideUp 0.25s ease-out',
    }}>
      {/* Mock browser chrome to suggest popup window */}
      <div style={{
        padding: '10px 14px',
        borderBottom: '1px solid #e5e7eb',
        background: '#f6f7f9',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <div style={{ display: 'flex', gap: 5 }}>
          <div style={{ width: 10, height: 10, borderRadius: 5, background: '#ef4444' }}/>
          <div style={{ width: 10, height: 10, borderRadius: 5, background: '#f59e0b' }}/>
          <div style={{ width: 10, height: 10, borderRadius: 5, background: '#10b981' }}/>
        </div>
        <div style={{
          flex: 1, padding: '3px 10px',
          background: 'white',
          border: '1px solid #e5e7eb',
          borderRadius: 5,
          fontSize: 11,
          color: '#6b7280',
          fontFamily: 'var(--font-mono)',
          display: 'flex', alignItems: 'center', gap: 5,
        }}>
          <span style={{ color: '#10b981' }}>🔒</span>
          auth.{provider.hostname}/oauth/consent
        </div>
      </div>

      <div style={{ padding: 26 }}>
        {/* Logos */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 14, marginBottom: 20,
        }}>
          <div style={{
            width: 52, height: 52, borderRadius: 12,
            background: provider.color,
            color: 'white', fontSize: 20, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-mono)',
          }}>{provider.mark}</div>
          <div style={{ color: '#9ca3af', fontSize: 20 }}>⇌</div>
          <div style={{
            width: 52, height: 52, borderRadius: 12,
            background: 'var(--accent)',
            color: 'white', fontSize: 20, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-mono)',
          }}>sb</div>
        </div>

        <h2 style={{
          fontSize: 18, fontWeight: 500, margin: 0,
          textAlign: 'center', color: '#111827',
          fontFamily: 'var(--font-display)', letterSpacing: -0.3,
        }}>
          Authorize SmallBizController
        </h2>
        <p style={{
          fontSize: 13, color: '#6b7280',
          textAlign: 'center', margin: '6px 0 18px',
          lineHeight: 1.5,
        }}>
          SmallBizController is requesting access to your <b style={{ color: '#111827' }}>{provider.label}</b> account ({provider.handle}).
        </p>

        <div style={{
          padding: 14,
          background: '#f9fafb',
          border: '1px solid #e5e7eb',
          borderRadius: 8,
          marginBottom: 18,
        }}>
          <div style={{ fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 600, marginBottom: 8 }}>
            Permissions requested
          </div>
          {scopes.map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'flex-start', gap: 8,
              padding: '6px 0',
              borderTop: i > 0 ? '1px solid #e5e7eb' : 'none',
            }}>
              <span style={{ color: '#10b981', fontSize: 11, marginTop: 2 }}>✓</span>
              <div>
                <div style={{ fontSize: 12, color: '#111827', fontWeight: 500 }}>{s.title}</div>
                <div style={{ fontSize: 11, color: '#6b7280', marginTop: 1 }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 11, color: '#9ca3af', marginBottom: 14, textAlign: 'center' }}>
          You can revoke this anytime from {provider.label} settings. SmallBizController does not post on your behalf.
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={onCancel} style={{
            flex: 1, padding: '10px 14px',
            background: 'white',
            border: '1px solid #d1d5db',
            borderRadius: 6,
            fontSize: 13, fontWeight: 500,
            color: '#374151',
            cursor: 'pointer',
            fontFamily: 'var(--font-ui)',
          }}>Cancel</button>
          <button onClick={onAllow} style={{
            flex: 1, padding: '10px 14px',
            background: provider.color,
            border: `1px solid ${provider.color}`,
            borderRadius: 6,
            fontSize: 13, fontWeight: 600,
            color: 'white',
            cursor: 'pointer',
            fontFamily: 'var(--font-ui)',
          }}>Allow access</button>
        </div>
      </div>
    </div>
  </div>
);

const AuthorizingModal = ({ provider }) => (
  <div style={{
    position: 'fixed', inset: 0,
    background: 'rgba(20,20,30,0.5)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 500, backdropFilter: 'blur(4px)',
  }}>
    <div style={{
      width: 360,
      padding: 32,
      background: 'white',
      borderRadius: 12,
      boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
      textAlign: 'center',
      fontFamily: 'var(--font-ui)',
    }}>
      <div style={{
        width: 48, height: 48, borderRadius: 24,
        border: '3px solid #e5e7eb',
        borderTopColor: 'var(--accent)',
        margin: '0 auto 16px',
        animation: 'spin 0.8s linear infinite',
      }}/>
      <div style={{ fontSize: 14, fontWeight: 500, color: '#111827' }}>
        Connecting to {provider.label}…
      </div>
      <div style={{ fontSize: 12, color: '#6b7280', marginTop: 4, fontFamily: 'var(--font-mono)' }}>
        exchanging token · validating scopes
      </div>
    </div>
  </div>
);

const ConnectLanding = ({ onStart }) => (
  <div style={{ padding: 'var(--page-pad)', maxWidth: 720, margin: '0 auto' }}>
    <div style={{
      padding: '32px 28px',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      marginBottom: 16,
      textAlign: 'center',
    }}>
      <div style={{
        width: 56, height: 56, borderRadius: 14,
        background: 'var(--accent)',
        color: 'white', fontSize: 22, fontWeight: 700,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 14px',
        fontFamily: 'var(--font-mono)',
      }}>sb</div>
      <h2 style={{
        fontSize: 22, fontWeight: 500, margin: 0,
        color: 'var(--ink)',
        fontFamily: 'var(--font-display)', letterSpacing: -0.5,
      }}>
        Connect LinkedIn to start pulling leads
      </h2>
      <p style={{
        fontSize: 13, color: 'var(--muted-fg)',
        margin: '8px 0 0', maxWidth: 440, marginLeft: 'auto', marginRight: 'auto',
        lineHeight: 1.55,
      }}>
        SmallBizController logs into LinkedIn + Sales Navigator once, then pulls every engagement signal each morning at 06:00 SGT.
      </p>
    </div>

    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      padding: 20,
      marginBottom: 16,
    }}>
      <div style={{ fontSize: 12, color: 'var(--muted-fg)', textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 600, marginBottom: 12 }}>
        What you'll set up
      </div>
      <StepRail current="disconnected"/>
    </div>

    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      overflow: 'hidden',
    }}>
      {[
        { icon: '◎', title: 'Profile views', desc: 'Who looked at your profile, with timestamps.' },
        { icon: '⇌', title: 'Connection activity', desc: 'Accepted requests, new connections, pending invites.' },
        { icon: '♥', title: 'Post likes & comments', desc: 'Engagement on your posts and comments you made.' },
        { icon: '✉', title: 'Direct messages', desc: 'Inbox threads — read-only, never sent automatically.' },
        { icon: '🎯', title: 'Sales Navigator searches', desc: 'Saved searches, leads lists, and intent signals.' },
      ].map((r, i) => (
        <div key={i} style={{
          padding: '12px 16px',
          display: 'flex', alignItems: 'center', gap: 12,
          borderTop: i > 0 ? '1px solid var(--border)' : 'none',
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'var(--chip-bg)',
            color: 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14,
          }}>{r.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{r.title}</div>
            <div style={{ fontSize: 11, color: 'var(--muted-fg)', marginTop: 1 }}>{r.desc}</div>
          </div>
          <span style={{ fontSize: 10, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>
            read only
          </span>
        </div>
      ))}
    </div>

    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
      <Button variant="accent" onClick={onStart} style={{ padding: '10px 20px', fontSize: 14 }}>
        Connect LinkedIn →
      </Button>
    </div>

    <div style={{
      marginTop: 14, textAlign: 'center',
      fontSize: 11, color: 'var(--muted-fg)',
    }}>
      Uses official LinkedIn OAuth 2.0 · Tokens encrypted at rest · SOC-2 Type II
    </div>
  </div>
);

const FirstSyncRunning = ({ onDone }) => {
  const [progress, setProgress] = React.useState(0);
  const [signalCounts, setSignalCounts] = React.useState({ view: 0, like: 0, comment: 0, connection: 0, dm: 0 });

  React.useEffect(() => {
    const targets = { view: 47, like: 31, comment: 12, connection: 8, dm: 4 };
    let frame = 0;
    const id = setInterval(() => {
      frame++;
      const p = Math.min(1, frame / 60);
      setProgress(p);
      setSignalCounts({
        view: Math.floor(targets.view * p),
        like: Math.floor(targets.like * p),
        comment: Math.floor(targets.comment * p),
        connection: Math.floor(targets.connection * p),
        dm: Math.floor(targets.dm * p),
      });
      if (p >= 1) {
        clearInterval(id);
        setTimeout(onDone, 600);
      }
    }, 55);
    return () => clearInterval(id);
  }, []);

  const phases = [
    { pct: 15, label: 'Authenticating session…' },
    { pct: 35, label: 'Fetching profile views (24h)…' },
    { pct: 55, label: 'Fetching post engagement…' },
    { pct: 75, label: 'Fetching Sales Navigator lists…' },
    { pct: 92, label: 'Scoring leads with Claude…' },
    { pct: 100, label: 'Done' },
  ];
  const phase = phases.find(p => progress * 100 <= p.pct) || phases[phases.length - 1];

  return (
    <div style={{ padding: 'var(--page-pad)', maxWidth: 720, margin: '0 auto' }}>
      <div style={{
        padding: '28px 24px',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 12,
      }}>
        <StepRail current="first_sync"/>
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <h2 style={{
            fontSize: 20, fontWeight: 500, margin: 0,
            color: 'var(--ink)', fontFamily: 'var(--font-display)', letterSpacing: -0.4,
          }}>
            Running your first sync
          </h2>
          <p style={{ fontSize: 13, color: 'var(--muted-fg)', margin: '6px 0 0' }}>
            Pulling the last 24 hours of activity. Future syncs run at 06:00 SGT automatically.
          </p>
        </div>

        <div style={{
          margin: '22px 0 10px',
          height: 6,
          background: 'var(--chip-bg)',
          borderRadius: 3,
          overflow: 'hidden',
        }}>
          <div style={{
            width: `${progress * 100}%`, height: '100%',
            background: 'var(--accent)',
            transition: 'width 0.08s linear',
          }}/>
        </div>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontSize: 11, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)',
        }}>
          <span>{phase.label}</span>
          <span>{Math.round(progress * 100)}%</span>
        </div>

        <div style={{
          marginTop: 20,
          display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8,
        }}>
          {[
            { type: 'view', label: 'Views', count: signalCounts.view },
            { type: 'like', label: 'Likes', count: signalCounts.like },
            { type: 'comment', label: 'Comments', count: signalCounts.comment },
            { type: 'connection', label: 'Connects', count: signalCounts.connection },
            { type: 'dm', label: 'DMs', count: signalCounts.dm },
          ].map(s => (
            <div key={s.type} style={{
              padding: 10,
              background: 'var(--canvas)',
              border: '1px solid var(--border)',
              borderRadius: 6,
              textAlign: 'center',
            }}>
              <SignalIcon type={s.type} size={12}/>
              <div style={{
                fontSize: 18, fontWeight: 500, color: 'var(--ink)',
                fontFamily: 'var(--font-display)', marginTop: 4, letterSpacing: -0.3,
              }}>{s.count}</div>
              <div style={{ fontSize: 10, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ConnectView = ({ onFinish }) => {
  const [state, setState] = React.useState('disconnected');

  const linkedinProvider = {
    label: 'LinkedIn',
    hostname: 'linkedin.com',
    handle: '@jonathanyeo',
    color: '#0A66C2',
    mark: 'in',
  };

  const navProvider = {
    label: 'Sales Navigator',
    hostname: 'linkedin.com',
    handle: 'Orbit Software · Team seat',
    color: '#1E3A5F',
    mark: 'SN',
  };

  const linkedinScopes = [
    { title: 'Read your profile + connections', desc: 'Name, title, company, 1st-degree network (~847 contacts).' },
    { title: 'Read engagement on your posts', desc: 'Views, likes, comments, shares — last 90 days.' },
    { title: 'Read your inbox', desc: 'Message threads, read-only. We never send unless you click send.' },
    { title: 'Read profile visits to your profile', desc: 'Who viewed you, when, and how often.' },
  ];

  const navScopes = [
    { title: 'Read saved searches & lead lists', desc: 'All lists in your Sales Navigator seat.' },
    { title: 'Read lead engagement signals', desc: 'Company changes, job changes, recent posts, buyer intent.' },
    { title: 'Read InMail thread metadata', desc: 'Thread subjects and reply status — message bodies not accessed.' },
  ];

  return (
    <div>
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: 18, fontWeight: 500, margin: 0, color: 'var(--ink)', fontFamily: 'var(--font-display)', letterSpacing: -0.3 }}>
            LinkedIn sync
          </h2>
          <div style={{ fontSize: 12, color: 'var(--muted-fg)', marginTop: 2 }}>
            One-time setup. Tokens are encrypted and stored server-side.
          </div>
        </div>
      </div>

      {state === 'disconnected' && (
        <ConnectLanding onStart={() => setState('linkedin_consent')}/>
      )}

      {state === 'linkedin_consent' && (
        <>
          <ConnectLanding onStart={() => setState('linkedin_consent')}/>
          <OAuthConsentModal
            provider={linkedinProvider}
            scopes={linkedinScopes}
            onCancel={() => setState('disconnected')}
            onAllow={() => {
              setState('authorizing');
              setTimeout(() => setState('nav_consent'), 1500);
            }}
          />
        </>
      )}

      {state === 'authorizing' && (
        <>
          <ConnectLanding onStart={() => {}}/>
          <AuthorizingModal provider={linkedinProvider}/>
        </>
      )}

      {state === 'nav_consent' && (
        <ConnectedIntermediate
          completedProvider="LinkedIn"
          onNext={() => setState('nav_consent_modal')}
        />
      )}

      {state === 'nav_consent_modal' && (
        <>
          <ConnectedIntermediate completedProvider="LinkedIn" onNext={() => {}}/>
          <OAuthConsentModal
            provider={navProvider}
            scopes={navScopes}
            onCancel={() => setState('nav_consent')}
            onAllow={() => {
              setState('nav_authorizing');
              setTimeout(() => setState('success'), 1400);
            }}
          />
        </>
      )}

      {state === 'nav_authorizing' && (
        <>
          <ConnectedIntermediate completedProvider="LinkedIn" onNext={() => {}}/>
          <AuthorizingModal provider={navProvider}/>
        </>
      )}

      {state === 'success' && (
        <ConnectedSuccess onRunFirstSync={() => setState('first_sync')} onSkip={() => onFinish()}/>
      )}

      {state === 'first_sync' && (
        <FirstSyncRunning onDone={() => onFinish()}/>
      )}
    </div>
  );
};

const ConnectedIntermediate = ({ completedProvider, onNext }) => (
  <div style={{ padding: 'var(--page-pad)', maxWidth: 720, margin: '0 auto' }}>
    <div style={{
      padding: 20,
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      marginBottom: 14,
    }}>
      <StepRail current="nav_consent"/>
    </div>

    <div style={{
      padding: '14px 16px',
      background: 'color-mix(in oklch, var(--success), transparent 90%)',
      border: '1px solid color-mix(in oklch, var(--success), transparent 70%)',
      borderRadius: 10,
      display: 'flex', alignItems: 'center', gap: 12,
      marginBottom: 14,
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: 14,
        background: 'var(--success)',
        color: 'white', fontSize: 14, fontWeight: 700,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>✓</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
          {completedProvider} connected — 847 contacts imported
        </div>
        <div style={{ fontSize: 11, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)', marginTop: 1 }}>
          @jonathanyeo · token expires in 60 days · auto-refresh enabled
        </div>
      </div>
    </div>

    <div style={{
      padding: 24,
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      textAlign: 'center',
    }}>
      <h3 style={{
        fontSize: 17, fontWeight: 500, margin: 0,
        color: 'var(--ink)', fontFamily: 'var(--font-display)', letterSpacing: -0.3,
      }}>
        Now connect Sales Navigator
      </h3>
      <p style={{
        fontSize: 13, color: 'var(--muted-fg)',
        margin: '6px 0 18px', lineHeight: 1.5,
        maxWidth: 420, marginLeft: 'auto', marginRight: 'auto',
      }}>
        Unlocks intent-based prospecting beyond your network — required for the AI fit scoring on the Sales Navigator view.
      </p>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <Button variant="secondary">Skip for now</Button>
        <Button variant="accent" onClick={onNext}>Connect Sales Navigator →</Button>
      </div>
    </div>
  </div>
);

const ConnectedSuccess = ({ onRunFirstSync, onSkip }) => (
  <div style={{ padding: 'var(--page-pad)', maxWidth: 720, margin: '0 auto' }}>
    <div style={{
      padding: 20,
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      marginBottom: 14,
    }}>
      <StepRail current="success"/>
    </div>

    <div style={{
      padding: 28,
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      textAlign: 'center',
    }}>
      <div style={{
        width: 56, height: 56, borderRadius: 28,
        background: 'color-mix(in oklch, var(--success), transparent 80%)',
        color: 'var(--success)',
        fontSize: 26,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 14px',
      }}>✓</div>
      <h3 style={{
        fontSize: 20, fontWeight: 500, margin: 0,
        color: 'var(--ink)', fontFamily: 'var(--font-display)', letterSpacing: -0.4,
      }}>
        You're all connected
      </h3>
      <p style={{
        fontSize: 13, color: 'var(--muted-fg)',
        margin: '6px 0 18px', lineHeight: 1.5,
        maxWidth: 440, marginLeft: 'auto', marginRight: 'auto',
      }}>
        Your first automatic sync runs tomorrow at <b style={{ color: 'var(--ink)', fontFamily: 'var(--font-mono)' }}>06:00 SGT</b>. Want to backfill the last 24 hours now?
      </p>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <Button variant="secondary" onClick={onSkip}>Wait until 6am</Button>
        <Button variant="accent" onClick={onRunFirstSync}>Run first sync now →</Button>
      </div>
    </div>

    <div style={{
      marginTop: 14,
      display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10,
    }}>
      <div style={{
        padding: '12px 14px',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: 6,
          background: '#0A66C2', color: 'white',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12, fontWeight: 700, fontFamily: 'var(--font-mono)',
        }}>in</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink)' }}>LinkedIn</div>
          <div style={{ fontSize: 10, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>@jonathanyeo</div>
        </div>
        <Pill tone="success">● connected</Pill>
      </div>
      <div style={{
        padding: '12px 14px',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: 6,
          background: '#1E3A5F', color: 'white',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 700, fontFamily: 'var(--font-mono)',
        }}>SN</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink)' }}>Sales Navigator</div>
          <div style={{ fontSize: 10, color: 'var(--muted-fg)', fontFamily: 'var(--font-mono)' }}>4 seats · Orbit</div>
        </div>
        <Pill tone="success">● connected</Pill>
      </div>
    </div>
  </div>
);

Object.assign(window, { ConnectView });
