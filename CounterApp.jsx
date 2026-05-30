import React, { useState } from 'react';

const batmanTheme = {
  bg: '#0d0d0d',
  card: '#1a1a1a',
  border: '#FFD700',
  accent: '#FFD700',
  text: '#FFD700',
  sub: '#888888',
  countColor: '#FFD700',
  btnInc: '#FFD700',
  btnIncText: '#000000',
  btnDec: '#c0392b',
  btnReset: '#333333',
  btnResetText: '#ffffff',
  stepActive: '#FFD700',
  stepActiveTxt: '#000000',
  name: 'Batman',
  tagline: 'The Dark Knight Counter',
  emoji: '🦇',
};

const spidermanTheme = {
  bg: '#f0f4ff',
  card: '#ffffff',
  border: '#CC0000',
  accent: '#CC0000',
  text: '#CC0000',
  sub: '#666666',
  countColor: '#003399',
  btnInc: '#CC0000',
  btnIncText: '#ffffff',
  btnDec: '#003399',
  btnReset: '#e0e0e0',
  btnResetText: '#333333',
  stepActive: '#CC0000',
  stepActiveTxt: '#ffffff',
  name: 'Spider-Man',
  tagline: 'Your Friendly Neighborhood Counter',
  emoji: '🕷',
};

const batAnimStyle = `
  @keyframes floatBat {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-10px); }
  }
  @keyframes floatSpid {
    0%, 100% { transform: translateY(0px) rotate(-3deg); }
    50%      { transform: translateY(-10px) rotate(3deg); }
  }
  @keyframes signalGlow {
    0%, 100% { opacity: 0.1; }
    50%      { opacity: 0.3; }
  }
  @keyframes btnPop {
    0%   { transform: scale(1); }
    30%  { transform: scale(0.91); }
    70%  { transform: scale(1.07); }
    100% { transform: scale(1); }
  }
  @keyframes countBounce {
    0%   { transform: scale(1); }
    40%  { transform: scale(1.2); }
    100% { transform: scale(1); }
  }
  .float-bat  { animation: floatBat  3s ease-in-out infinite; }
  .float-spid { animation: floatSpid 3s ease-in-out infinite; }
  .btn-pop    { animation: btnPop    0.35s ease; }
  .count-anim { animation: countBounce 0.3s ease; }
`;

function BatmanBackground() {
  return (
    <svg width="100%" height="100%"
      viewBox="0 0 400 300"
      style={{ position:'absolute', top:0, left:0, opacity:0.08, pointerEvents:'none' }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="200" cy="110" r="80"  fill="none" stroke="#FFD700" strokeWidth="1.5"
        style={{ animation:'signalGlow 3s infinite' }} />
      <circle cx="200" cy="110" r="110" fill="none" stroke="#FFD700" strokeWidth="1"
        style={{ animation:'signalGlow 3s infinite 0.5s' }} />
      <circle cx="200" cy="110" r="140" fill="none" stroke="#FFD700" strokeWidth="0.5"
        style={{ animation:'signalGlow 3s infinite 1s' }} />
      <path d="M182 98 Q200 78 218 98 Q213 92 200 102 Q187 92 182 98Z" fill="#FFD700" />
      <path d="M158 100 Q174 80 184 96 Q172 88 162 100Z" fill="#FFD700" />
      <path d="M216 96 Q226 80 242 100 Q236 88 218 96Z" fill="#FFD700" />
    </svg>
  );
}

function SpidermanBackground() {
  const rings  = [20, 50, 80, 110, 140];
  const angles = [0, 30, 60, 90, 120, 150];
  return (
    <svg width="100%" height="200"
      viewBox="0 0 400 200"
      style={{ position:'absolute', top:0, left:0, opacity:0.07, pointerEvents:'none' }}
      xmlns="http://www.w3.org/2000/svg"
    >
      {rings.map((r, i) => (
        <circle key={i} cx="200" cy="100" r={r}
          fill="none" stroke="#CC0000" strokeWidth="0.8" />
      ))}
      {angles.map((a, i) => {
        const rad = (a * Math.PI) / 180;
        return (
          <line key={i}
            x1="200" y1="100"
            x2={200 + 170 * Math.cos(rad)}
            y2={100 + 170 * Math.sin(rad)}
            stroke="#CC0000" strokeWidth="0.6" />
        );
      })}
    </svg>
  );
}

function CounterApp() {
  const [isDark,     setIsDark]     = useState(true);
  const [count,      setCount]      = useState(0);
  const [step,       setStep]       = useState(1);
  const [btnAnim,    setBtnAnim]    = useState('');
  const [countAnim,  setCountAnim]  = useState(false);

  const t = isDark ? batmanTheme : spidermanTheme;

  const triggerAnim = (btnId) => {
    setBtnAnim(btnId);
    setCountAnim(true);
    setTimeout(() => { setBtnAnim(''); setCountAnim(false); }, 400);
  };

  const handleIncrement = () => { setCount(prev => prev + step); triggerAnim('inc'); };
  const handleDecrement = () => { setCount(prev => prev - step); triggerAnim('dec'); };
  const handleReset     = () => { setCount(0);                   triggerAnim('res'); };

  return (
    <>
      <style>{batAnimStyle}</style>

      <div style={{
        minHeight: '100vh',
        background: t.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        transition: 'background 0.5s',
        fontFamily: 'Segoe UI, sans-serif',
      }}>
        <div style={{
          maxWidth: '420px',
          width: '100%',
          background: t.card,
          borderRadius: '20px',
          border: `2px solid ${t.border}`,
          padding: '28px 24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.5s',
        }}>

          {/* Background Design */}
          {isDark ? <BatmanBackground /> : <SpidermanBackground />}

          <div style={{ position: 'relative', zIndex: 1 }}>

            {/* Theme Toggle Button */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '8px' }}>
              <button
                onClick={() => setIsDark(prev => !prev)}
                style={{
                  background: t.accent,
                  color: isDark ? '#000' : '#fff',
                  border: 'none',
                  borderRadius: '20px',
                  padding: '6px 16px',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  letterSpacing: '0.05em',
                }}
              >
                {isDark ? '☀ Switch to Spider-Man' : '🌑 Switch to Batman'}
              </button>
            </div>

            {/* Hero Emoji with Float Animation */}
            <div
              className={isDark ? 'float-bat' : 'float-spid'}
              style={{ fontSize: '60px', marginBottom: '8px' }}
            >
              {t.emoji}
            </div>

            {/* Title */}
            <h2 style={{ fontSize: '22px', fontWeight: '800', color: t.text, margin: '0 0 4px' }}>
              {t.name} Counter
            </h2>
            <p style={{ fontSize: '12px', color: t.sub, marginBottom: '20px' }}>
              {t.tagline}
            </p>

            {/* Count Display */}
            <div
              className={countAnim ? 'count-anim' : ''}
              style={{
                fontSize: '90px',
                fontWeight: '900',
                color: count > 0 ? t.btnInc : count < 0 ? '#c0392b' : t.countColor,
                lineHeight: '1',
                marginBottom: '20px',
                letterSpacing: '-2px',
                transition: 'color 0.3s',
              }}
            >
              {count}
            </div>

            {/* Step Size Selector */}
            <p style={{
              fontSize: '11px', fontWeight: '700', textTransform: 'uppercase',
              letterSpacing: '0.1em', color: t.sub, marginBottom: '8px',
            }}>
              Step Size
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
              {[1, 2, 5, 10].map((s) => (
                <button
                  key={s}
                  onClick={() => setStep(s)}
                  style={{
                    width: '48px', height: '38px',
                    border: `2px solid ${step === s ? t.stepActive : t.border + '55'}`,
                    borderRadius: '8px',
                    background: step === s ? t.stepActive : 'transparent',
                    color: step === s ? t.stepActiveTxt : t.text,
                    fontSize: '14px', fontWeight: '700', cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>

              <button
                onClick={handleDecrement}
                className={btnAnim === 'dec' ? 'btn-pop' : ''}
                style={{
                  flex: 1, padding: '13px 6px', border: 'none',
                  borderRadius: '12px', background: t.btnDec, color: '#fff',
                  fontSize: '15px', fontWeight: '700', cursor: 'pointer',
                }}
              >
                − Decrement
              </button>

              <button
                onClick={handleReset}
                className={btnAnim === 'res' ? 'btn-pop' : ''}
                style={{
                  flex: 0.7, padding: '13px 6px', border: 'none',
                  borderRadius: '12px', background: t.btnReset, color: t.btnResetText,
                  fontSize: '15px', fontWeight: '700', cursor: 'pointer',
                }}
              >
                ↺ Reset
              </button>

              <button
                onClick={handleIncrement}
                className={btnAnim === 'inc' ? 'btn-pop' : ''}
                style={{
                  flex: 1, padding: '13px 6px', border: 'none',
                  borderRadius: '12px', background: t.btnInc, color: t.btnIncText,
                  fontSize: '15px', fontWeight: '700', cursor: 'pointer',
                }}
              >
                + Increment
              </button>

            </div>

            {/* Info */}
            <p style={{ fontSize: '12px', color: t.sub }}>
              Step: <strong style={{ color: t.text }}>{step}</strong>
              &nbsp;|&nbsp;
              Mode: <strong style={{ color: t.text }}>{isDark ? 'Dark' : 'Light'}</strong>
            </p>

          </div>
        </div>
      </div>
    </>
  );
}

export default CounterApp;