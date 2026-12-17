import { useEffect, useRef, useState } from "react";
import { WISHES, FAMILY, verdictFor, rupees } from "../data/wishes";
import { fireConfetti } from "./confetti";
import useInView from "./useInView";

const COMBOS = [
  [], ["camera"], ["laptop"], ["massager"],
  ["camera", "laptop"], ["camera", "massager"], ["laptop", "massager"],
  ["camera", "laptop", "massager"],
];

export default function SantaSack({ selected, setSelected, toggle }) {
  const [ref, inView] = useInView(0.2);
  const [rolling, setRolling] = useState(false);
  const [sent, setSent] = useState(false);
  const prevCount = useRef(selected.length);
  const verdict = verdictFor(selected);
  const total = WISHES.filter((w) => selected.includes(w.id)).reduce((s, w) => s + w.price, 0);
  const legend = selected.length === WISHES.length;

  useEffect(() => {
    if (legend && prevCount.current < WISHES.length) fireConfetti();
    prevCount.current = selected.length;
  }, [legend, selected.length]);

  const elvesDecide = () => {
    if (rolling) return;
    setRolling(true);
    let n = 0;
    const id = setInterval(() => {
      setSelected(COMBOS[1 + ((Math.random() * (COMBOS.length - 1)) | 0)]);
      if (++n > 10) { clearInterval(id); setRolling(false); }
    }, 110);
  };

  const quick = [
    { label: "Any one", ids: () => [WISHES[(Math.random() * 3) | 0].id] },
    { label: `${FAMILY.kid}'s two`, ids: () => ["camera", "laptop"] },
    { label: "All three ✨", ids: () => WISHES.map((w) => w.id) },
  ];

  const send = () => {
    setSent(true);
    fireConfetti({ y: 0.3, count: 120 });
  };

  return (
    <section id="sack" ref={ref} className={`section sack-section ${inView ? "is-in" : ""}`}>
      <header className="section-head">
        <p className="eyebrow">Santa's choice</p>
        <h2>Pick one, pick two, <em>or be a legend</em></h2>
        <p className="lede">
          Santa, we know the sleigh has a weight limit. Choose any one, any two, or all three.
          Every choice gets an honest review from the family.
        </p>
      </header>

      <div className="sack-grid">
        <div className="sack-stage">
          <div className={`sack ${selected.length ? "has-items" : ""} ${legend ? "legend" : ""}`} key={selected.join()}>
            <div className="sack-items">
              {WISHES.filter((w) => selected.includes(w.id)).map((w, i) => (
                <img key={w.id} src={w.image} alt="" style={{ "--d": `${i * 0.08}s`, "--r": `${(i - 1) * 14}deg` }} />
              ))}
            </div>
            <svg className="sack-bag" viewBox="0 0 220 200" aria-hidden="true">
              <defs>
                <linearGradient id="bag" x1="0" x2="1">
                  <stop offset="0" stopColor="#b3122e" />
                  <stop offset="0.5" stopColor="#e0334f" />
                  <stop offset="1" stopColor="#a10f28" />
                </linearGradient>
              </defs>
              <path d="M30 40 Q 110 20 190 40 Q 215 120 180 180 Q 110 200 40 180 Q 5 120 30 40Z" fill="url(#bag)" />
              <path d="M30 40 Q 110 20 190 40 Q 110 58 30 40Z" fill="#7a0a1d" />
              <path d="M60 60 Q 70 120 55 170" stroke="#ff8899" strokeOpacity=".35" strokeWidth="6" fill="none" strokeLinecap="round" />
              <ellipse cx="110" cy="36" rx="86" ry="9" fill="none" stroke="#ffcf5c" strokeWidth="6" strokeDasharray="10 8" />
            </svg>
            {legend && <div className="legend-stamp">LEGEND</div>}
          </div>
          <div className="sack-total">
            <span>Sleigh bill</span>
            <strong>{rupees(total)}</strong>
            <small>{selected.length} of {WISHES.length} gifts · prices from Amazon.in</small>
          </div>
        </div>

        <div className="sack-panel">
          <div className="pick-list" role="group" aria-label="Choose gifts">
            {WISHES.map((w) => {
              const on = selected.includes(w.id);
              return (
                <button
                  key={w.id}
                  type="button"
                  className={`pick ${on ? "on" : ""}`}
                  style={{ "--accent": w.accent }}
                  onClick={() => toggle(w.id)}
                  aria-pressed={on}
                >
                  <img src={w.image} alt="" />
                  <span className="pick-text">
                    <strong>{w.title}</strong>
                    <small>{w.owner === "kid" ? `for ${FAMILY.kid}` : "for Appa"} · {rupees(w.price)}</small>
                  </span>
                  <span className="pick-check" aria-hidden="true">{on ? "✓" : "+"}</span>
                </button>
              );
            })}
          </div>

          <div className="quick-row">
            {quick.map((q) => (
              <button key={q.label} type="button" className="chip" onClick={() => setSelected(q.ids())}>
                {q.label}
              </button>
            ))}
            <button type="button" className="chip chip-dice" onClick={elvesDecide} disabled={rolling}>
              <span className={rolling ? "dice rolling" : "dice"}>🎲</span> Let the elves decide
            </button>
          </div>

          <div className="verdict" aria-live="polite" key={verdict.title}>
            <span className="verdict-emoji">{verdict.emoji}</span>
            <div>
              <h3>{verdict.title}</h3>
              <p>{verdict.text}</p>
            </div>
          </div>

          <button type="button" className="btn btn-gold btn-send" onClick={send} disabled={!selected.length}>
            ✉️ Seal the letter &amp; send to the North Pole
          </button>
        </div>
      </div>

      {sent && (
        <div className="modal" role="dialog" aria-modal="true" onClick={() => setSent(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="envelope" aria-hidden="true">
              <div className="env-flap" />
              <div className="env-letter">Dear Santa…</div>
              <div className="env-body" />
              <div className="env-seal">🎅</div>
            </div>
            <h3>Letter delivered! 📬</h3>
            <p>
              Elf #427 signed for it and said, “{selected.length === 3
                ? "Three gifts? Santa just fainted. In a good way."
                : selected.length === 2
                  ? "Two gifts. Very reasonable. Santa likes this family."
                  : "One gift. So humble. Extra cookies for you."}”
            </p>
            <ul className="modal-list">
              {WISHES.filter((w) => selected.includes(w.id)).map((w) => (
                <li key={w.id}><img src={w.image} alt="" />{w.title}</li>
              ))}
            </ul>
            <button type="button" className="btn btn-gold" onClick={() => setSent(false)}>Ho ho ho, close</button>
          </div>
        </div>
      )}
    </section>
  );
}
