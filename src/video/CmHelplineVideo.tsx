import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { VIDEO_SCENES, VOICEOVER_LEAD_FRAMES } from './videoScenes';

const SceneFrame: React.FC<{
  sceneNumber: number;
  badgeText: string;
  subtitle: string;
  children: React.ReactNode;
}> = ({ sceneNumber, badgeText, subtitle, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const subOpacity = interpolate(frame, [8, 22], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 18% 18%, #1e293b 0%, #090d16 65%, #030712 100%)',
        fontFamily: 'Inter, system-ui, sans-serif',
        color: '#f8fafc',
        padding: '48px 64px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Top Tricolor Bar + Header */}
      <div>
        <div
          style={{
            height: 6,
            width: '100%',
            borderRadius: 999,
            background: 'linear-gradient(90deg, #f97316 0%, #ffffff 50%, #10b981 100%)',
            marginBottom: 24,
            opacity: 0.9,
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 18,
                background: 'linear-gradient(135deg, #ea580c, #f59e0b)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: 26,
                boxShadow: '0 12px 30px rgba(234,88,12,0.45)',
              }}
            >
              181
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>
                CM Helpline 181 MP — AI Root-Cause Intelligence
              </div>
              <div style={{ fontSize: 18, color: '#94a3b8', marginTop: 2 }}>
                Software-Only AI & Preventive Analytics Layer
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '10px 22px',
              borderRadius: 999,
              background: 'rgba(249, 115, 22, 0.16)',
              border: '1px solid rgba(251, 146, 60, 0.45)',
              color: '#fdba74',
              fontSize: 18,
              fontWeight: 700,
              transform: `scale(${enter})`,
            }}
          >
            Scene {sceneNumber}/7 • {badgeText}
          </div>
        </div>
      </div>

      {/* Main Content Canvas */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 0' }}>
        {children}
      </div>

      {/* Hinglish Voiceover Caption Bar */}
      <div
        style={{
          opacity: subOpacity,
          background: 'rgba(15, 23, 42, 0.92)',
          border: '1px solid rgba(148, 163, 184, 0.28)',
          borderRadius: 20,
          padding: '20px 30px',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          boxShadow: '0 20px 45px rgba(0,0,0,0.45)',
        }}
      >
        <div
          style={{
            padding: '6px 14px',
            borderRadius: 10,
            background: '#4f46e5',
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: 0.6,
            flexShrink: 0,
          }}
        >
          HINGLISH GUIDE
        </div>
        <div style={{ fontSize: 23, fontWeight: 600, color: '#f1f5f9', lineHeight: 1.38 }}>
          {subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- SCENE 1: PROBLEM HOOK ---------------- */
const Scene1Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    { area: 'Kolar Road, Bhopal', dept: 'Bijli (Energy)', count: '54 Calls / Week', issue: 'Transformer phir jal gaya!' },
    { area: 'Scheme 54, Indore', dept: 'Paani (PHE)', count: '41 Calls / Week', issue: 'Nal mein ganda paani aa raha hai!' },
    { area: 'MP Nagar, Bhopal', dept: 'Sadak & Naali', count: '36 Calls / Week', issue: 'Gaddha aur waterlogging wapas!' },
  ];

  return (
    <SceneFrame
      sceneNumber={1}
      badgeText="Asal Samasya"
      subtitle={VIDEO_SCENES[0].voiceoverHinglish}
    >
      <div style={{ width: '100%', display: 'flex', gap: 36, alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <div
            style={{
              display: 'inline-block',
              padding: '8px 18px',
              borderRadius: 999,
              background: 'rgba(244, 63, 94, 0.18)',
              border: '1px solid rgba(244, 63, 94, 0.5)',
              color: '#fda4af',
              fontSize: 18,
              fontWeight: 700,
              marginBottom: 20,
            }}
          >
            CURRENT SYSTEM LIMITATION
          </div>
          <div style={{ fontSize: 54, fontWeight: 900, lineHeight: 1.12, marginBottom: 22 }}>
            Ticket Forward Hota Hai,
            <span style={{ color: '#fb7185', display: 'block' }}>Asli Jad Theek Nahi Hoti!</span>
          </div>
          <div style={{ fontSize: 24, color: '#cbd5e1', lineHeight: 1.5 }}>
            Citizen baar-baar 181 par call karta hai, department temporary repair karke ticket close kar deta hai — aur agle hafte wahi samasya wapas aati hai.
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 22 }}>
          {cards.map((c, idx) => {
            const s = spring({ frame: frame - idx * 14, fps, config: { damping: 14 } });
            const pulse = 1 + Math.sin((frame + idx * 12) * 0.14) * 0.018;
            return (
              <div
                key={c.area}
                style={{
                  transform: `translateX(${(1 - s) * 80}px) scale(${pulse})`,
                  opacity: s,
                  background: 'rgba(30, 41, 59, 0.9)',
                  border: '1px solid rgba(244, 63, 94, 0.45)',
                  borderRadius: 20,
                  padding: '22px 26px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: 16, color: '#fb923c', fontWeight: 700 }}>
                    {c.dept} • {c.area}
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>"{c.issue}"</div>
                </div>
                <div
                  style={{
                    padding: '10px 18px',
                    borderRadius: 12,
                    background: '#e11d48',
                    fontSize: 18,
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                  }}
                >
                  REPEAT • {c.count}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};

/* ---------------- SCENE 2: KPIs & 3 ANALYTICS CHARTS ---------------- */
const Scene2Analytics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const kpis = [
    { label: '181 Calls Scanned', val: Math.round(interpolate(frame, [0, 45], [0, 721], { extrapolateRight: 'clamp' })), color: '#818cf8' },
    { label: 'Active Hotspots', val: 5, color: '#fb7185' },
    { label: 'Avg Repeat Rate', val: '67%', color: '#fbbf24' },
    { label: 'Actions Dispatched', val: '2 / 6', color: '#fb923c' },
    { label: 'Monthly Cost Saved', val: '₹19.1L', color: '#2dd4bf' },
    { label: 'Projected Repeat Drop', val: '-50%', color: '#34d399' },
  ];

  const depts = [
    { name: 'Bijli (Energy)', calls: 184, pct: 95, repeat: '78%' },
    { name: 'Paani (PHE)', calls: 142, pct: 76, repeat: '71%' },
    { name: 'Rajaswa & PDS', calls: 118, pct: 64, repeat: '69%' },
    { name: 'Sadak & Naali', calls: 109, pct: 58, repeat: '64%' },
    { name: 'Swasthya (Health)', calls: 92, pct: 50, repeat: '62%' },
  ];

  const barGrow = interpolate(frame, [20, 75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <SceneFrame
      sceneNumber={2}
      badgeText="6 KPIs & Live Charts"
      subtitle={VIDEO_SCENES[1].voiceoverHinglish}
    >
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 28 }}>
        {/* 6 KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 18 }}>
          {kpis.map((k, i) => {
            const s = spring({ frame: frame - i * 6, fps, config: { damping: 15 } });
            return (
              <div
                key={k.label}
                style={{
                  transform: `translateY(${(1 - s) * 28}px)`,
                  opacity: s,
                  background: 'rgba(15, 23, 42, 0.92)',
                  border: `1px solid ${k.color}55`,
                  borderRadius: 18,
                  padding: '20px 18px',
                }}
              >
                <div style={{ fontSize: 15, color: '#94a3b8', fontWeight: 600 }}>{k.label}</div>
                <div style={{ fontSize: 38, fontWeight: 900, color: k.color, marginTop: 8 }}>{k.val}</div>
              </div>
            );
          })}
        </div>

        {/* 3 Charts Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr 1fr', gap: 24 }}>
          {/* Dept Bars */}
          <div style={{ background: 'rgba(30,41,59,0.75)', border: '1px solid #334155', borderRadius: 20, padding: 24 }}>
            <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 16, color: '#fb923c' }}>
              Department Repeat Volume (Click to Filter)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {depts.map((d) => (
                <div key={d.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, marginBottom: 6 }}>
                    <span style={{ fontWeight: 600 }}>{d.name}</span>
                    <span style={{ color: '#fda4af', fontWeight: 700 }}>{d.calls} ({d.repeat})</span>
                  </div>
                  <div style={{ height: 12, borderRadius: 999, background: '#0f172a', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${d.pct * barGrow}%`,
                        background: 'linear-gradient(90deg, #f97316, #fb7185)',
                        borderRadius: 999,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Root Cause Breakdown */}
          <div style={{ background: 'rgba(30,41,59,0.75)', border: '1px solid #334155', borderRadius: 20, padding: 24 }}>
            <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 16, color: '#818cf8' }}>
              Asli Jad Breakdown
            </div>
            <div style={{ height: 22, borderRadius: 999, overflow: 'hidden', display: 'flex', gap: 3, marginBottom: 22 }}>
              <div style={{ width: `${35 * barGrow}%`, background: '#f59e0b' }} />
              <div style={{ width: `${27 * barGrow}%`, background: '#6366f1' }} />
              <div style={{ width: `${26 * barGrow}%`, background: '#f43f5e' }} />
              <div style={{ width: `${12 * barGrow}%`, background: '#06b6d4' }} />
            </div>
            {[
              ['Infrastructure / Material', '35%', '#f59e0b'],
              ['System / Process Gap', '27%', '#6366f1'],
              ['Capacity Overload', '26%', '#f43f5e'],
              ['Staff / Roster Shortage', '12%', '#06b6d4'],
            ].map(([lbl, p, col]) => (
              <div key={lbl} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, marginBottom: 12 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 12, height: 12, borderRadius: 3, background: col, display: 'inline-block' }} />
                  {lbl}
                </span>
                <strong style={{ color: '#f8fafc' }}>{p}</strong>
              </div>
            ))}
          </div>

          {/* Before vs After Curve */}
          <div style={{ background: 'rgba(30,41,59,0.75)', border: '1px solid #334155', borderRadius: 20, padding: 24 }}>
            <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 12, color: '#34d399' }}>
              Forwarding vs AI Preventive Fix
            </div>
            <svg viewBox="0 0 320 180" style={{ width: '100%', height: 190 }}>
              <line x1="20" y1="155" x2="305" y2="155" stroke="#475569" strokeWidth="1.5" />
              <polyline
                fill="none"
                stroke="#f43f5e"
                strokeWidth="4"
                strokeDasharray="8 6"
                points="25,110 80,98 135,84 190,68 245,50 300,32"
              />
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="5"
                strokeDasharray="400"
                strokeDashoffset={400 * (1 - barGrow)}
                points="25,110 80,104 135,114 190,126 245,136 300,145"
              />
              <text x="25" y="25" fill="#fda4af" fontSize="14" fontWeight="700">Old Forwarding (Rising)</text>
              <text x="155" y="142" fill="#6ee7b7" fontSize="14" fontWeight="700">AI Preventive (-50%+)</text>
            </svg>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

/* ---------------- SCENE 3: MP GEO-CLUSTER MAP & STEP A ---------------- */
const Scene3MapStepA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pins = [
    { name: 'Gwalior 92', x: 55, y: 20, color: '#f59e0b' },
    { name: 'Ujjain 76', x: 24, y: 42, color: '#10b981' },
    { name: 'Bhopal (MP Nagar) 109', x: 52, y: 42, color: '#f59e0b' },
    { name: 'Bhopal (Kolar) 184', x: 46, y: 63, color: '#f43f5e', active: true },
    { name: 'Indore 142', x: 24, y: 67, color: '#f43f5e' },
    { name: 'Jabalpur 118', x: 74, y: 54, color: '#f59e0b' },
  ];

  const weekly = [18, 24, 31, 39, 48, 54];
  const grow = interpolate(frame, [20, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <SceneFrame
      sceneNumber={3}
      badgeText="MP Map + Step A"
      subtitle={VIDEO_SCENES[2].voiceoverHinglish}
    >
      <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 32, alignItems: 'center' }}>
        {/* MP Map Box */}
        <div
          style={{
            position: 'relative',
            height: 500,
            borderRadius: 24,
            background: 'linear-gradient(135deg, #0f172a, #1e1b4b)',
            border: '1px solid #334155',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', top: 20, left: 24, fontSize: 18, fontWeight: 700, color: '#fdba74' }}>
            Madhya Pradesh — High-Alert Repeat Geo-Clusters
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <path
              d="M 48 10 L 58 14 L 62 24 L 74 28 L 86 35 L 90 48 L 80 62 L 66 72 L 52 74 L 38 82 L 22 76 L 14 60 L 18 42 L 32 34 L 42 22 Z"
              fill="rgba(255,255,255,0.06)"
              stroke="rgba(251,146,60,0.55)"
              strokeWidth="0.7"
            />
          </svg>
          {pins.map((p, idx) => {
            const pop = spring({ frame: frame - idx * 8, fps });
            const ring = 1 + Math.sin(frame * 0.18 + idx) * 0.25;
            return (
              <div
                key={p.name}
                style={{
                  position: 'absolute',
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  transform: `translate(-50%, -50%) scale(${pop})`,
                }}
              >
                {p.active && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: -14,
                      borderRadius: 999,
                      border: '3px solid #fb7185',
                      transform: `scale(${ring})`,
                      opacity: 0.65,
                    }}
                  />
                )}
                <div
                  style={{
                    padding: '8px 16px',
                    borderRadius: 999,
                    background: p.color,
                    color: '#fff',
                    fontSize: 16,
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                    boxShadow: p.active ? '0 0 0 4px #fff' : '0 8px 20px rgba(0,0,0,0.45)',
                  }}
                >
                  {p.name}
                </div>
              </div>
            );
          })}
        </div>

        {/* Step A Card */}
        <div
          style={{
            background: 'rgba(30, 41, 59, 0.85)',
            border: '1px solid #6366f1',
            borderRadius: 24,
            padding: 30,
          }}
        >
          <div style={{ fontSize: 16, fontWeight: 800, color: '#a5b4fc', letterSpacing: 1 }}>
            STEP A • PATTERN DETECTION
          </div>
          <div style={{ fontSize: 30, fontWeight: 900, marginTop: 8 }}>
            CL-BPL-01: Kolar Road Transformer Tripping
          </div>
          <div style={{ fontSize: 18, color: '#cbd5e1', marginTop: 8 }}>
            54 repeat calls in last 7 days (Peak: 7 PM – 11 PM)
          </div>

          {/* Weekly Bars */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 180, marginTop: 28, paddingBottom: 10 }}>
            {weekly.map((v, idx) => (
              <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: '#e2e8f0' }}>{v}</span>
                <div
                  style={{
                    width: '100%',
                    height: Math.round((v / 54) * 120 * grow),
                    borderRadius: '10px 10px 0 0',
                    background: 'linear-gradient(180deg, #818cf8, #4f46e5)',
                  }}
                />
                <span style={{ fontSize: 15, color: '#94a3b8' }}>W{idx + 1}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
            {['#transformer', '#bijli', '#voltage', '#fuse', '#kolar'].map((kw) => (
              <span
                key={kw}
                style={{
                  padding: '6px 14px',
                  borderRadius: 8,
                  background: 'rgba(99, 102, 241, 0.2)',
                  border: '1px solid rgba(129, 140, 248, 0.45)',
                  color: '#c7d2fe',
                  fontSize: 16,
                  fontFamily: 'monospace',
                }}
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

/* ---------------- SCENE 4: STEP B & STEP C ---------------- */
const Scene4StepBC: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tasks = [
    { title: '250 kVA Heavy Transformer Upgrade Sanction Karein', drop: '-45% repeats', checkAt: 130 },
    { title: '11kV Underground Cable Thermal Audit & Joint Repair', drop: '-20% repeats', checkAt: 240 },
    { title: 'Custom Task (+ Add Task): Feeder Load Balancing Audit', drop: '-12% repeats', checkAt: 340 },
  ];

  const checkedCount = tasks.filter((t) => frame >= t.checkAt).length;
  const dropPct = 50 + checkedCount * 8;

  return (
    <SceneFrame
      sceneNumber={4}
      badgeText="Step B & Step C"
      subtitle={VIDEO_SCENES[3].voiceoverHinglish}
    >
      <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
        {/* Step B */}
        <div
          style={{
            background: 'rgba(120, 53, 15, 0.25)',
            border: '2px solid rgba(245, 158, 11, 0.65)',
            borderRadius: 24,
            padding: 32,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 17, fontWeight: 800, color: '#fbbf24' }}>
              STEP B • ASLI JAD (ROOT CAUSE)
            </span>
            <span
              style={{
                padding: '6px 16px',
                borderRadius: 999,
                background: '#f59e0b',
                color: '#0f172a',
                fontWeight: 900,
                fontSize: 16,
              }}
            >
              94% AI Confidence
            </span>
          </div>
          <div style={{ fontSize: 30, fontWeight: 900, marginTop: 18, color: '#fef3c7' }}>
            Purani 11kV Cable + Peak Evening Load Overload (118% Capacity)
          </div>
          <div style={{ fontSize: 19, color: '#e2e8f0', marginTop: 16, lineHeight: 1.5 }}>
            14 naye residential apartments judne se 100 kVA transformer par overload aa raha hai — sirf fuse badalne se problem khatam nahi ho rahi.
          </div>
          <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              '• 74% calls shaam 7–11 PM peak load par aayi',
              '• Same feeder par 45 din mein 11 baar fuse badla gaya',
              '• Reopen rate 78% • Monthly Saving: ₹4.2L',
            ].map((pt) => (
              <div key={pt} style={{ fontSize: 17, color: '#fde68a', fontWeight: 600 }}>
                {pt}
              </div>
            ))}
          </div>
        </div>

        {/* Step C */}
        <div
          style={{
            background: 'rgba(6, 78, 59, 0.28)',
            border: '2px solid rgba(16, 185, 129, 0.65)',
            borderRadius: 24,
            padding: 32,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 17, fontWeight: 800, color: '#34d399' }}>
              STEP C • PREVENTIVE CHECKLIST
            </span>
            <span style={{ fontSize: 18, fontWeight: 900, color: '#6ee7b7' }}>
              Projected Drop: -{dropPct}%
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 24 }}>
            {tasks.map((t, i) => {
              const done = frame >= t.checkAt;
              const s = spring({ frame: frame - i * 10, fps });
              return (
                <div
                  key={t.title}
                  style={{
                    opacity: s,
                    background: done ? 'rgba(16, 185, 129, 0.22)' : 'rgba(15, 23, 42, 0.75)',
                    border: `1px solid ${done ? '#10b981' : '#334155'}`,
                    borderRadius: 16,
                    padding: '18px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 8,
                      background: done ? '#10b981' : 'transparent',
                      border: '2px solid #10b981',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      fontSize: 18,
                    }}
                  >
                    {done ? '✓' : ''}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 19, fontWeight: 700 }}>{t.title}</div>
                    <div style={{ fontSize: 15, color: '#6ee7b7', marginTop: 4 }}>{t.drop}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

/* ---------------- SCENE 5: WORK-ORDER & WHATSAPP ALERT ---------------- */
const Scene5WorkOrder: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const modalPop = spring({ frame, fps, config: { damping: 14 } });
  const dispatched = frame > 190;
  const stampScale = spring({ frame: frame - 190, fps, config: { damping: 10, stiffness: 180 } });

  return (
    <SceneFrame
      sceneNumber={5}
      badgeText="Work-Order & Alert"
      subtitle={VIDEO_SCENES[4].voiceoverHinglish}
    >
      <div
        style={{
          width: 1180,
          transform: `scale(${modalPop})`,
          background: '#0f172a',
          border: '2px solid #f97316',
          borderRadius: 28,
          padding: 34,
          boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 900 }}>Dispatch Preventive Work Order</div>
            <div style={{ fontSize: 17, color: '#94a3b8' }}>
              Assigned Nodal Officer: Er. Rajesh Tiwari (Executive Engineer, MPMKVVCL Bhopal South)
            </div>
          </div>
          <div
            style={{
              padding: '10px 18px',
              borderRadius: 12,
              background: '#ea580c',
              fontSize: 17,
              fontWeight: 800,
            }}
          >
            SLA: 24 Hours (Emergency)
          </div>
        </div>

        <div
          style={{
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.45)',
            borderRadius: 18,
            padding: 24,
            fontFamily: 'monospace',
            fontSize: 19,
            lineHeight: 1.55,
            color: '#d1fae5',
          }}
        >
          <div>[CM HELPLINE 181 - AI PREVENTIVE ALERT]</div>
          <div>Cluster: CL-BPL-01 (Bhopal • Kolar Road Ward 80-82)</div>
          <div>Asli Jad: Purani 11kV Cable + Peak Evening Overload (118%)</div>
          <div>Action: 250 kVA heavy transformer upgrade & joint repair</div>
          <div>SLA Deadline: 24 Hours (Emergency)</div>
        </div>

        {dispatched && (
          <div
            style={{
              position: 'absolute',
              right: 48,
              bottom: 36,
              transform: `scale(${stampScale}) rotate(-6deg)`,
              padding: '14px 28px',
              borderRadius: 14,
              background: '#10b981',
              color: '#022c22',
              fontWeight: 900,
              fontSize: 24,
              boxShadow: '0 12px 30px rgba(16,185,129,0.5)',
            }}
          >
            ✓ WORK ORDER DISPATCHED!
          </div>
        )}
      </div>
    </SceneFrame>
  );
};

/* ---------------- SCENE 6: LIVE SIMULATOR, BATCH & CSV ---------------- */
const Scene6Simulator: React.FC = () => {
  const frame = useCurrentFrame();
  const sampleText = 'Kolar Road Ward 80 mein shaam ko phir transformer trip ho gaya...';
  const chars = Math.min(sampleText.length, Math.floor(frame * 0.9));
  const showMatch = frame > 95;

  return (
    <SceneFrame
      sceneNumber={6}
      badgeText="Live AI Simulator & CSV"
      subtitle={VIDEO_SCENES[5].voiceoverHinglish}
    >
      <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1.25fr 0.9fr', gap: 30 }}>
        <div style={{ background: 'rgba(30,41,59,0.85)', border: '1px solid #4f46e5', borderRadius: 24, padding: 30 }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#a5b4fc', marginBottom: 16 }}>
            Live 181 Complaint AI Simulator
          </div>
          <div
            style={{
              background: '#090d16',
              border: '1px solid #334155',
              borderRadius: 14,
              padding: '18px 22px',
              fontSize: 21,
              color: '#f8fafc',
              minHeight: 72,
            }}
          >
            {sampleText.slice(0, chars)}
            <span style={{ color: '#818cf8' }}>|</span>
          </div>

          {showMatch && (
            <div
              style={{
                marginTop: 22,
                background: 'rgba(79, 70, 229, 0.2)',
                border: '1px solid #818cf8',
                borderRadius: 16,
                padding: 22,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, fontWeight: 800 }}>
                <span style={{ color: '#34d399' }}>✓ Merged into CL-BPL-01 (+1 Repeat Logged)</span>
                <span style={{ color: '#c7d2fe' }}>98% Match Confidence</span>
              </div>
              <div style={{ fontSize: 18, color: '#e2e8f0', marginTop: 10 }}>
                Matched Tokens: <code>#transformer</code> <code>#kolar</code> • Dept: Bijli (Energy)
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {[
            ['Run Batch (8 Calls)', 'Ek click mein 8 MP districts ki complaints scan & auto-cluster karein.', '#10b981'],
            ['Upload CSV / TXT', 'Bulk helpline call logs upload karke real-time clustering chalayein.', '#6366f1'],
            ['Export CSV Report', 'Collectors & Dept Heads ke liye filtered report 1-click download.', '#f97316'],
          ].map(([title, desc, col]) => (
            <div
              key={title}
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                border: `1px solid ${col}`,
                borderRadius: 18,
                padding: 22,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: col }}>{title}</div>
              <div style={{ fontSize: 17, color: '#cbd5e1', marginTop: 6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </SceneFrame>
  );
};

/* ---------------- SCENE 7: ARCHITECTURE & IMPACT ---------------- */
const Scene7Impact: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stages = [
    { step: '1. Data Input', text: '181 Calls, Text, Geo & History', color: '#64748b' },
    { step: '2. AI Brain', text: 'Pattern + Root Cause + Fix', color: '#6366f1' },
    { step: '3. Officer Dashboard', text: 'Alerts, SLA & Checklist', color: '#f97316' },
    { step: '4. Asli Impact', text: 'Repeat Complaints BAND!', color: '#10b981' },
  ];

  return (
    <SceneFrame
      sceneNumber={7}
      badgeText="System & Impact"
      subtitle={VIDEO_SCENES[6].voiceoverHinglish}
    >
      <div style={{ width: '100%', textAlign: 'center' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 42 }}>
          {stages.map((st, idx) => {
            const s = spring({ frame: frame - idx * 10, fps });
            return (
              <div
                key={st.step}
                style={{
                  transform: `translateY(${(1 - s) * 35}px)`,
                  opacity: s,
                  background: 'rgba(15, 23, 42, 0.9)',
                  border: `2px solid ${st.color}`,
                  borderRadius: 22,
                  padding: '28px 20px',
                }}
              >
                <div style={{ fontSize: 18, fontWeight: 800, color: st.color }}>{st.step}</div>
                <div style={{ fontSize: 23, fontWeight: 900, marginTop: 12 }}>{st.text}</div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 44, fontWeight: 900, color: '#34d399' }}>
          Target Users: Line Departments • CM Helpline Team • PSMD
        </div>
      </div>
    </SceneFrame>
  );
};

export const CmHelplineExplainerVideo: React.FC = () => {
  const sceneComponents = [
    <Scene1Problem />,
    <Scene2Analytics />,
    <Scene3MapStepA />,
    <Scene4StepBC />,
    <Scene5WorkOrder />,
    <Scene6Simulator />,
    <Scene7Impact />,
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#030712' }}>
      {VIDEO_SCENES.map((scene, idx) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
        >
          {sceneComponents[idx]}
          <Sequence from={VOICEOVER_LEAD_FRAMES}>
            <Audio src={scene.audioSrc} volume={1} />
          </Sequence>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
