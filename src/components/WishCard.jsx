import { useRef } from "react";
import useInView from "./useInView";
import { FAMILY, rupees } from "../data/wishes";

export default function WishCard({ wish, index, inSack, onToggle }) {
  const [ref, inView] = useInView(0.3);
  const tiltRef = useRef(null);
  const forKid = wish.owner === "kid";
  const off = Math.round((1 - wish.price / wish.mrp) * 100);

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = tiltRef.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => {
    const el = tiltRef.current;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <article
      ref={ref}
      className={`wish ${inView ? "is-open" : ""} ${inSack ? "in-sack" : ""}`}
      style={{ "--accent": wish.accent, "--i": index }}
    >
      <div className="wish-tilt" ref={tiltRef} onPointerMove={onMove} onPointerLeave={onLeave}>
        {/* gift wrap that tears open when the card scrolls into view */}
        <div className="wrap" aria-hidden="true">
          <div className="wrap-half wrap-left" />
          <div className="wrap-half wrap-right" />
          <div className="wrap-bow">🎀</div>
          <div className="wrap-tag">For {forKid ? FAMILY.kid : FAMILY.dad}</div>
        </div>

        <div className="wish-shine" aria-hidden="true" />

        <div className="wish-media">
          <span className={`owner-tag ${forKid ? "kid" : "dad"}`}>
            {forKid ? `🧒 For ${FAMILY.kid}` : `👨 For ${FAMILY.dad} (Appa)`}
          </span>
          <span className="off-tag">-{off}%</span>
          <img src={wish.image} alt={wish.product} loading="lazy" />
        </div>

        <div className="wish-body">
          <h3 className="wish-title">{wish.title}</h3>
          <p className="wish-product">{wish.product}</p>

          <ul className="wish-perks">
            {wish.perks.map((p) => <li key={p}>{p}</li>)}
          </ul>

          <blockquote className="wish-note">
            <span className="note-pin" aria-hidden="true">📌</span>
            {wish.note}
          </blockquote>

          <div className="wish-price">
            <span className="now">{rupees(wish.price)}</span>
            <span className="was">{rupees(wish.mrp)}</span>
          </div>

          <div className="wish-actions">
            <button
              type="button"
              className={`btn btn-sack ${inSack ? "on" : ""}`}
              onClick={() => onToggle(wish.id)}
              aria-pressed={inSack}
            >
              {inSack ? "✓ In Santa's sack" : "🎒 Add to Santa's sack"}
            </button>
            <a className="btn btn-ghost" href={wish.link} target="_blank" rel="noopener noreferrer">
              View on Amazon ↗
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
