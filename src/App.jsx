import { useEffect, useState } from "react";
import "./App.css";
import SnowCanvas from "./components/SnowCanvas";
import NightSky from "./components/NightSky";
import Countdown from "./components/Countdown";
import WishCard from "./components/WishCard";
import SantaSack from "./components/SantaSack";
import DeliveryLabel from "./components/DeliveryLabel";
import useInView from "./components/useInView";
import { WISHES, FAMILY } from "./data/wishes";

const STORE = "santa-sack-2026";
const loadSack = () => {
  try {
    const v = JSON.parse(localStorage.getItem(STORE));
    return Array.isArray(v) ? v.filter((id) => WISHES.some((w) => w.id === id)) : [];
  } catch {
    return [];
  }
};

function NiceList() {
  const [ref, inView] = useInView(0.3);
  const rows = [
    { who: FAMILY.kid, emoji: "🧒", pct: 100, note: "Ate vegetables twice. Only cried a little." },
    { who: `${FAMILY.dad} (Appa)`, emoji: "👨", pct: 94, note: "-6% for eating the kid's Christmas cookies. Allegedly." },
  ];
  return (
    <section ref={ref} className={`section nice-section ${inView ? "is-in" : ""}`}>
      <header className="section-head">
        <p className="eyebrow">Official North Pole audit</p>
        <h2>The Nice List report</h2>
      </header>
      <div className="nice-grid">
        {rows.map((r, i) => (
          <div className="nice-row" key={r.who} style={{ "--pct": `${r.pct}%`, "--i": i }}>
            <span className="nice-avatar" aria-hidden="true">{r.emoji}</span>
            <div className="nice-info">
              <div className="nice-top">
                <strong>{r.who}</strong>
                <span className="nice-pct">{r.pct}% nice</span>
              </div>
              <div className="nice-bar"><span /></div>
              <small>{r.note}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [selected, setSelected] = useState(loadSack);

  useEffect(() => {
    localStorage.setItem(STORE, JSON.stringify(selected));
  }, [selected]);

  const toggle = (id) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const kidCount = WISHES.filter((w) => w.owner === "kid").length;

  return (
    <div className="app">
      <SnowCanvas />

      <header className="hero">
        <NightSky />
        <nav className="topbar">
          <span className="brand">🎅 Team {FAMILY.dad}</span>
          <div className="topbar-links">
            <a href="#wishes">Wishes</a>
            <a href="#sack"><span className="hide-sm">Santa's sack</span><span className="show-sm">Sack</span></a>
            <a href="#deliver">Address</a>
          </div>
        </nav>

        <div className="hero-inner">
          <p className="hero-badge"><span className="bell">🔔</span> Christmas 2026 · Priority mail to the North Pole</p>
          <h1 className="hero-title">
            <span className="line">Dear</span>
            <span className="line accent">Santa,</span>
          </h1>
          <p className="hero-sub">
            😇 We've been <em>mostly</em> good this year{" "}
            <span className="aside">(the "mostly" is Appa's fault 🙈)</span>.
            Here's our tiny, very reasonable list 👇
          </p>
          <ul className="hero-pills">
            <li style={{ "--i": 0 }}><span className="pill-emoji">🧸</span><span><strong>{kidCount} wishes</strong> for little {FAMILY.kid}</span></li>
            <li style={{ "--i": 1 }}><span className="pill-emoji">😴</span><span><strong>1 wish</strong> for tired Appa</span></li>
            <li style={{ "--i": 2 }}><span className="pill-emoji">🤞</span><span>Pick <strong>1, 2 or all 3</strong>, no pressure*</span></li>
          </ul>
          <p className="hero-fine">
            🍪 Cookies ready · 🥛 Badam milk ready · 🥕 Carrots for the reindeer ready
            <br />
            <small>*a little pressure</small>
          </p>
          <Countdown />
          <div className="hero-cta">
            <a href="#wishes" className="btn btn-gold">🎁 Unwrap our wishes</a>
            <a href="#sack" className="btn btn-glass">🎒 Fill Santa's sack</a>
          </div>
        </div>
        <a href="#wishes" className="scroll-cue" aria-label="Scroll to wishes"><span /></a>
      </header>

      <main>
        <NiceList />

        <section id="wishes" className="section wishes-section">
          <header className="section-head">
            <p className="eyebrow">The list</p>
            <h2>Three little wishes</h2>
            <p className="lede">Scroll and each gift unwraps itself. Elves are very efficient this year.</p>
          </header>
          <div className="wish-grid">
            {WISHES.map((w, i) => (
              <WishCard
                key={w.id}
                wish={w}
                index={i}
                inSack={selected.includes(w.id)}
                onToggle={toggle}
              />
            ))}
          </div>
        </section>

        <SantaSack selected={selected} setSelected={setSelected} toggle={toggle} />

        <DeliveryLabel />
      </main>

      <footer className="footer">
        <div className="footer-lights" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => <span key={i} style={{ "--i": i }} />)}
        </div>
        <p className="footer-big">Merry Christmas &amp; Happy New Year! 🎄</p>
        <p>Made with love and too much hot chocolate by {FAMILY.dad}.</p>
        <p className="footer-ps">P.S. Santa, the cookies are on the second shelf. {FAMILY.kid} counted them.</p>
      </footer>
    </div>
  );
}
