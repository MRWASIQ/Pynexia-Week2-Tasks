import { useEffect, useMemo, useState } from 'react';

const KEY = 'ledger-entries-v2';
const CATS = [
  { name: 'Food', color: '#b5452b' },
  { name: 'Transport', color: '#2f6f73' },
  { name: 'Bills', color: '#6b5a9c' },
  { name: 'Shopping', color: '#c08a2e' },
  { name: 'Other', color: '#6f6a5f' },
];
const COLOR = Object.fromEntries(CATS.map((c) => [c.name, c.color]));

const fmt = (n) => `PKR ${Math.round(n).toLocaleString('en-PK')}`;

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];
  }
}

const blank = { text: '', amount: '', kind: 'expense', cat: 'Food' };

export default function App() {
  const [entries, setEntries] = useState(read);
  const [draft, setDraft] = useState(blank);
  const [err, setErr] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(entries)); } catch { /* storage full or blocked */ }
  }, [entries]);

  const totals = useMemo(() => {
    const inc = entries.filter((e) => e.kind === 'income').reduce((s, e) => s + e.amount, 0);
    const exp = entries.filter((e) => e.kind === 'expense').reduce((s, e) => s + e.amount, 0);
    const byCat = Object.fromEntries(CATS.map((c) => [c.name, 0]));
    entries.filter((e) => e.kind === 'expense').forEach((e) => { byCat[e.cat] += e.amount; });
    return { inc, exp, bal: inc - exp, byCat };
  }, [entries]);

  const list = filter === 'All' ? entries : entries.filter((e) => e.cat === filter);

  const add = (ev) => {
    ev.preventDefault();
    const amount = Number(draft.amount);
    if (!draft.text.trim()) return setErr('Describe the entry, for example "Chai and samosa".');
    if (!(amount > 0)) return setErr('Amount must be more than zero.');
    setErr('');
    setEntries((p) => [{ id: crypto.randomUUID(), ...draft, text: draft.text.trim(), amount, when: Date.now() }, ...p]);
    setDraft({ ...blank, kind: draft.kind, cat: draft.cat });
  };

  const remove = (id) => setEntries((p) => p.filter((e) => e.id !== id));

  return (
    <div className="book">
      <aside className="side">
        <p className="balance-label">Balance</p>
        <p className={`balance ${totals.bal < 0 ? 'neg' : ''}`}>{fmt(totals.bal)}</p>
        <div className="pair">
          <div><span>In</span><b className="pos">{fmt(totals.inc)}</b></div>
          <div><span>Out</span><b className="neg">{fmt(totals.exp)}</b></div>
        </div>

        <div className="split" aria-label="Spending by category">
          {totals.exp === 0
            ? <i style={{ width: '100%', background: '#d8d1c0' }} />
            : CATS.map((c) => totals.byCat[c.name] > 0 && (
                <i key={c.name} title={`${c.name}: ${fmt(totals.byCat[c.name])}`}
                   style={{ width: `${(totals.byCat[c.name] / totals.exp) * 100}%`, background: c.color }} />
              ))}
        </div>
        <ul className="legend">
          {CATS.map((c) => (
            <li key={c.name}><i style={{ background: c.color }} />{c.name} <span>{fmt(totals.byCat[c.name])}</span></li>
          ))}
        </ul>

        <form className="form" onSubmit={add} noValidate>
          <div className="kind" role="group" aria-label="Entry type">
            {['expense', 'income'].map((k) => (
              <button key={k} type="button" className={draft.kind === k ? 'on' : ''} onClick={() => setDraft({ ...draft, kind: k })}>
                {k === 'expense' ? 'Spent' : 'Received'}
              </button>
            ))}
          </div>
          <input placeholder="What was it for?" value={draft.text} onChange={(e) => setDraft({ ...draft, text: e.target.value })} aria-label="Description" />
          <input type="number" min="1" placeholder="Amount" value={draft.amount} onChange={(e) => setDraft({ ...draft, amount: e.target.value })} aria-label="Amount" />
          <select value={draft.cat} onChange={(e) => setDraft({ ...draft, cat: e.target.value })} aria-label="Category">
            {CATS.map((c) => <option key={c.name}>{c.name}</option>)}
          </select>
          {err && <p className="err" role="alert">{err}</p>}
          <button className="save">Add to ledger</button>
        </form>
      </aside>

      <main className="ledger">
        <div className="ledger-top">
          <h1>Ledger</h1>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by category">
            <option>All</option>
            {CATS.map((c) => <option key={c.name}>{c.name}</option>)}
          </select>
        </div>

        {list.length === 0 ? (
          <p className="empty">Nothing recorded yet. Add a line from the panel on the left.</p>
        ) : (
          <table>
            <thead>
              <tr><th>Entry</th><th>Category</th><th className="r">Amount</th><th /></tr>
            </thead>
            <tbody>
              {list.map((e) => (
                <tr key={e.id}>
                  <td>
                    <span className="dot" style={{ background: COLOR[e.cat] }} />
                    {e.text}
                    <small>{new Date(e.when).toLocaleDateString()}</small>
                  </td>
                  <td>{e.cat}</td>
                  <td className={`r ${e.kind === 'income' ? 'pos' : 'neg'}`}>
                    {e.kind === 'income' ? '+' : '−'}{fmt(e.amount)}
                  </td>
                  <td className="r">
                    <button className="del" onClick={() => remove(e.id)} aria-label={`Delete ${e.text}`}>×</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>
    </div>
  );
}
