import { useCallback, useEffect, useState } from 'react';

const OPTIONS = [
  { key: 'upper', label: 'Capital letters', hint: 'A to Z', chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' },
  { key: 'lower', label: 'Small letters', hint: 'a to z', chars: 'abcdefghijklmnopqrstuvwxyz' },
  { key: 'digits', label: 'Numbers', hint: '0 to 9', chars: '0123456789' },
  { key: 'symbols', label: 'Symbols', hint: '! @ # $ % & *', chars: '!@#$%^&*()-_=+?' },
];

function randomInt(max) {
  const buf = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / max) * max;
  let v;
  do {
    crypto.getRandomValues(buf);
    v = buf[0];
  } while (v >= limit);
  return v % max;
}

function makePassword(length, chosen) {
  const sets = OPTIONS.filter((o) => chosen[o.key]).map((o) => o.chars);
  if (sets.length === 0) return '';
  const pool = sets.join('');
  const chars = sets.map((s) => s[randomInt(s.length)]);
  while (chars.length < length) chars.push(pool[randomInt(pool.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.slice(0, length).join('');
}

// Estimated bits of randomness = length x log2(size of character pool)
function bitsFor(length, chosen) {
  const pool = OPTIONS.filter((o) => chosen[o.key]).reduce((n, o) => n + o.chars.length, 0);
  return pool ? Math.round(length * Math.log2(pool)) : 0;
}

function describe(bits) {
  if (bits === 0) return { label: 'Pick at least one option', percent: 0, tone: 'none' };
  if (bits < 50) return { label: 'Weak', percent: 25, tone: 'weak' };
  if (bits < 70) return { label: 'Fair', percent: 50, tone: 'fair' };
  if (bits < 90) return { label: 'Strong', percent: 75, tone: 'strong' };
  return { label: 'Very strong', percent: 100, tone: 'vault' };
}

export default function App() {
  const [length, setLength] = useState(16);
  const [chosen, setChosen] = useState({ upper: true, lower: true, digits: true, symbols: true });
  const [password, setPassword] = useState('');
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState('');
  const [reveal, setReveal] = useState(true);

  const anyChosen = Object.values(chosen).some(Boolean);
  const bits = bitsFor(length, chosen);
  const rating = describe(bits);

  const generate = useCallback(() => {
    const next = makePassword(length, chosen);
    setPassword(next);
    if (next) setHistory((h) => [next, ...h].slice(0, 5));
  }, [length, chosen]);

  // Generate once on load and whenever the length or options change
  useEffect(() => { generate(); }, [length, chosen]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(''), 1500);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
    } catch {
      setCopied('error');
    }
  };

  const toggle = (key) => setChosen((c) => ({ ...c, [key]: !c[key] }));

  const ringOffset = 2 * Math.PI * 34 * (1 - rating.percent / 100);

  return (
    <main className="app">
      <section className="card main">
        <header>
          <h1>Password generator</h1>
          <p>Make a strong password. It is created in your browser and is never sent anywhere.</p>
        </header>

        <div className="result">
          <div className={`secret ${reveal ? '' : 'hidden'}`} aria-live="polite">
            {password ? (reveal ? password : '•'.repeat(password.length)) : 'Choose at least one option'}
          </div>
          <div className="actions">
            <button className="ghost" onClick={() => setReveal((r) => !r)}>{reveal ? 'Hide' : 'Show'}</button>
            <button className="primary" onClick={() => copy(password, 'current')} disabled={!password}>
              {copied === 'current' ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>

        <div className="strength">
          <svg viewBox="0 0 80 80" aria-hidden="true">
            <circle cx="40" cy="40" r="34" className="track" />
            <circle cx="40" cy="40" r="34" className={`arc ${rating.tone}`}
              strokeDasharray={2 * Math.PI * 34} strokeDashoffset={ringOffset} />
          </svg>
          <div>
            <strong>{rating.label}</strong>
            <span>{bits ? `About ${bits} bits of randomness` : 'No character types selected'}</span>
          </div>
        </div>

        <button className="secondary" onClick={generate} disabled={!anyChosen}>Generate another</button>
      </section>

      <aside className="card side">
        <div className="length">
          <div className="length-top">
            <span>Length</span>
            <b>{length}</b>
          </div>
          <input type="range" min="8" max="40" value={length} onChange={(e) => setLength(Number(e.target.value))} aria-label="Password length" />
          <div className="ticks"><span>8</span><span>24</span><span>40</span></div>
        </div>

        <ul className="options">
          {OPTIONS.map((o) => (
            <li key={o.key}>
              <button className={`switch ${chosen[o.key] ? 'on' : ''}`} role="switch" aria-checked={chosen[o.key]} onClick={() => toggle(o.key)}>
                <span className="text">
                  <strong>{o.label}</strong>
                  <small>{o.hint}</small>
                </span>
                <span className="knob" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>

        <div className="history">
          <h2>Recent</h2>
          {history.length === 0 ? <p className="none">Nothing yet</p> : (
            <ul>
              {history.map((h, i) => (
                <li key={i}>
                  <code>{h}</code>
                  <button onClick={() => copy(h, `h${i}`)}>{copied === `h${i}` ? 'Copied' : 'Copy'}</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>

      {copied === 'error' && <p className="toast" role="alert">Clipboard is blocked. Select the password and copy it manually.</p>}
    </main>
  );
}
