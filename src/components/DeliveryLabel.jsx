import { useState } from "react";
import useInView from "./useInView";
import { FAMILY } from "../data/wishes";

const ADDRESS_LINES = ["Number 4, first floor", "3rd E cross road, BTM stage 2", "Bengaluru, Karnataka 560076", "India 🇮🇳"];
const FULL_ADDRESS = "Number 4, first floor, 3rd E cross road, BTM stage 2, Bengaluru, Karnataka 560076, India";
const PHONE = "8189838485";
const PHONE_PRETTY = "+91 81898 38485";

export default function DeliveryLabel() {
  const [ref, inView] = useInView(0.25);
  const [copied, setCopied] = useState(null);

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard can be blocked; the text is still visible to copy by hand */
    }
    setCopied(key);
    setTimeout(() => setCopied(null), 1800);
  };

  return (
    <section id="deliver" ref={ref} className={`section deliver-section ${inView ? "is-in" : ""}`}>
      <header className="section-head">
        <p className="eyebrow">Sleigh GPS</p>
        <h2>Where to land the reindeer</h2>
        <p className="lede">No chimney in a Bengaluru flat, sorry. Please use the door and park the reindeer away from the traffic.</p>
      </header>

      <div className="label">
        <div className="label-top">
          <div>
            <span className="label-kicker">North Pole Post · Priority Sleigh</span>
            <strong className="label-name">{FAMILY.dad} V &amp; family</strong>
          </div>
          <div className="stamp" aria-hidden="true">
            <span>🎄</span>
            <small>NP · 25 DEC</small>
          </div>
        </div>

        <div className="label-row">
          <span className="label-icon" aria-hidden="true">📍</span>
          <address>
            {ADDRESS_LINES.map((l) => <span key={l}>{l}</span>)}
          </address>
          <button type="button" className="copy" onClick={() => copy(FULL_ADDRESS, "addr")}>
            {copied === "addr" ? "Copied ✓" : "Copy"}
          </button>
        </div>

        <div className="label-row">
          <span className="label-icon" aria-hidden="true">📞</span>
          <a className="phone" href={`tel:+91${PHONE}`}>{PHONE_PRETTY}</a>
          <button type="button" className="copy" onClick={() => copy(PHONE, "phone")}>
            {copied === "phone" ? "Copied ✓" : "Copy"}
          </button>
        </div>

        <div className="label-foot">
          <div className="barcode" aria-hidden="true">
            {Array.from({ length: 38 }, (_, i) => (
              <i key={i} style={{ width: [1, 2, 3, 1, 4, 2][(i * 7) % 6] }} />
            ))}
          </div>
          <div className="label-warnings">
            <span>⚠️ Fragile: contains a child's excitement</span>
            <span>⏰ Deliver by: Christmas Eve, before bedtime</span>
          </div>
        </div>
      </div>
    </section>
  );
}
