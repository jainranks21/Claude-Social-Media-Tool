// Instagram 1:1 post designs — Scandi lifestyle / room inspiration
// Two variations: Editorial minimal (type-led) + Warm hygge (photo-forward)

const POST_SIZE = 540; // 1:1 artboard size in canvas

// ─────────────────────────────────────────────────────────────
// Shared — photo placeholder with label
// ─────────────────────────────────────────────────────────────
function PhotoPlaceholder({ label, tone = 'warm', style = {} }) {
  const tones = {
    warm:   { a: '#d8c8b4', b: '#c9b59c', ink: '#5a4a35' },
    cool:   { a: '#d4d9d4', b: '#c0c7c0', ink: '#3a4540' },
    sage:   { a: '#c8cfbd', b: '#b4bda6', ink: '#3d4635' },
    espresso: { a: '#4a3f36', b: '#3a3028', ink: '#d8c8b4' },
    cream:  { a: '#ebe4d8', b: '#ded4c3', ink: '#6a5c48' },
  };
  const t = tones[tone] || tones.warm;
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative',
      background: `repeating-linear-gradient(135deg, ${t.a} 0 14px, ${t.b} 14px 28px)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
      ...style,
    }}>
      <div style={{
        fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
        fontSize: 10, letterSpacing: 1.2, textTransform: 'uppercase',
        color: t.ink, opacity: 0.75,
        padding: '6px 10px',
        background: 'rgba(255,255,255,0.35)',
        backdropFilter: 'blur(2px)',
        border: `1px solid ${t.ink}20`,
      }}>{label}</div>
    </div>
  );
}

// Wordmark placeholder (generic Scandi type — not a brand asset)
function Wordmark({ color = '#1a1815', size = 11, letterSpacing = 4 }) {
  return (
    <div style={{
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSize: size, fontWeight: 600, letterSpacing,
      color, textTransform: 'uppercase',
    }}>SKEIDAR</div>
  );
}

// ─────────────────────────────────────────────────────────────
// VARIATION A — Editorial minimal
// Split composition: large typographic headline left, room photo right
// ─────────────────────────────────────────────────────────────
function PostEditorial({ headline, eyebrow, cta, palette }) {
  const p = palette || {
    bg: '#f4efe8',
    ink: '#1a1815',
    accent: '#b86b4a',
    muted: '#8a8278',
  };
  return (
    <div style={{
      width: POST_SIZE, height: POST_SIZE,
      background: p.bg, color: p.ink,
      fontFamily: 'Inter, system-ui, sans-serif',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      position: 'relative',
    }}>
      {/* Left — type panel */}
      <div style={{
        padding: '28px 22px 24px',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between',
      }}>
        <div>
          <Wordmark color={p.ink} />
          <div style={{
            marginTop: 10,
            fontSize: 9, letterSpacing: 2, textTransform: 'uppercase',
            color: p.muted, fontWeight: 500,
          }}>{eyebrow}</div>
        </div>

        <div style={{
          fontFamily: '"Fraunces", "Cormorant Garamond", Georgia, serif',
          fontSize: 42, lineHeight: 0.95, letterSpacing: -1.2,
          fontWeight: 400,
          fontVariationSettings: '"SOFT" 30, "opsz" 144',
          textWrap: 'pretty',
        }}>
          {headline.map((line, i) => (
            <div key={i} style={{
              fontStyle: i === 1 ? 'italic' : 'normal',
              color: i === 1 ? p.accent : p.ink,
            }}>{line}</div>
          ))}
        </div>

        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          fontSize: 10, letterSpacing: 0.5, color: p.muted,
        }}>
          <div>
            <div style={{ fontWeight: 600, color: p.ink, marginBottom: 2 }}>{cta}</div>
            <div>skeidar.no</div>
          </div>
          <div style={{
            fontFamily: 'ui-monospace, Menlo, monospace',
            fontSize: 9, opacity: 0.6,
          }}>N° 01 / SS26</div>
        </div>
      </div>

      {/* Right — full-bleed room photo */}
      <div style={{ position: 'relative' }}>
        <PhotoPlaceholder label="Living room · styled" tone="warm" />
        {/* caption strip */}
        <div style={{
          position: 'absolute', bottom: 14, left: 14, right: 14,
          fontSize: 9, letterSpacing: 1, textTransform: 'uppercase',
          color: '#1a1815', opacity: 0.75,
          display: 'flex', justifyContent: 'space-between',
          background: 'rgba(244,239,232,0.85)',
          padding: '6px 10px',
          backdropFilter: 'blur(4px)',
        }}>
          <span>Sofa · Nord</span>
          <span>→</span>
        </div>
      </div>

      {/* thin divider */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0, left: '50%',
        width: 1, background: p.ink, opacity: 0.1,
      }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// VARIATION B — Warm hygge (photo-forward)
// Full-bleed lifestyle photo with overlay card
// ─────────────────────────────────────────────────────────────
function PostHygge({ headline, eyebrow, cta, palette }) {
  const p = palette || {
    bg: '#2a2420',
    card: '#f0e6d6',
    ink: '#2a2420',
    accent: '#7a8468',
    muted: '#6a5c48',
  };
  return (
    <div style={{
      width: POST_SIZE, height: POST_SIZE,
      position: 'relative', overflow: 'hidden',
      fontFamily: 'Inter, system-ui, sans-serif',
      background: p.bg,
    }}>
      {/* Full-bleed photo */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <PhotoPlaceholder label="Cozy reading nook · autumn light" tone="espresso" />
      </div>

      {/* Subtle gradient for legibility */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.35) 100%)',
      }} />

      {/* Top row — wordmark + tag */}
      <div style={{
        position: 'absolute', top: 22, left: 22, right: 22,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <Wordmark color="#f0e6d6" />
        <div style={{
          fontSize: 9, letterSpacing: 1.5, textTransform: 'uppercase',
          color: '#f0e6d6', opacity: 0.85,
          border: '1px solid rgba(240,230,214,0.4)',
          padding: '4px 9px', borderRadius: 999,
        }}>{eyebrow}</div>
      </div>

      {/* Bottom overlay card */}
      <div style={{
        position: 'absolute', left: 22, right: 22, bottom: 22,
        background: p.card,
        padding: '22px 22px 18px',
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        gap: 16, alignItems: 'end',
      }}>
        <div>
          <div style={{
            fontFamily: '"Fraunces", Georgia, serif',
            fontSize: 30, lineHeight: 1.0, letterSpacing: -0.8,
            fontWeight: 400, color: p.ink,
            fontVariationSettings: '"SOFT" 50, "opsz" 144',
          }}>
            {headline.map((line, i) => (
              <div key={i} style={{
                fontStyle: i === 1 ? 'italic' : 'normal',
              }}>{line}</div>
            ))}
          </div>
          <div style={{
            marginTop: 14,
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase',
            fontWeight: 600, color: p.accent,
          }}>
            <span>{cta}</span>
            <span style={{
              display: 'inline-block', width: 18, height: 1,
              background: p.accent,
            }} />
          </div>
        </div>

        {/* side stamp */}
        <div style={{
          display: 'flex', flexDirection: 'column',
          alignItems: 'flex-end', gap: 4,
          borderLeft: `1px solid ${p.ink}22`,
          paddingLeft: 14,
          fontFamily: 'ui-monospace, Menlo, monospace',
          fontSize: 9, color: p.muted,
          letterSpacing: 0.5,
        }}>
          <div style={{ fontSize: 22, fontWeight: 500, color: p.ink, lineHeight: 1,
            fontFamily: '"Fraunces", Georgia, serif', fontStyle: 'italic' }}>04</div>
          <div>VÅR 26</div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PostEditorial, PostHygge, PhotoPlaceholder, Wordmark });
