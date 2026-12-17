import { useEffect, useState } from "react";

const target = () => {
  const now = new Date();
  let xmas = new Date(now.getFullYear(), 11, 25);
  // Keep showing "it's Christmas" for the whole day of the 25th.
  if (now >= new Date(now.getFullYear(), 11, 26)) xmas = new Date(now.getFullYear() + 1, 11, 25);
  return xmas;
};

const left = () => {
  const diff = Math.max(0, target() - new Date());
  return {
    done: diff === 0,
    days: Math.floor(diff / 864e5),
    hours: Math.floor((diff / 36e5) % 24),
    minutes: Math.floor((diff / 6e4) % 60),
    seconds: Math.floor((diff / 1e3) % 60),
  };
};

export default function Countdown() {
  const [t, setT] = useState(left);
  useEffect(() => {
    const id = setInterval(() => setT(left()), 1000);
    return () => clearInterval(id);
  }, []);

  if (t.done) {
    return <div className="countdown countdown--done">🎄 It's Christmas! Check under the tree! 🎁</div>;
  }

  const cells = [
    ["days", "Days"],
    ["hours", "Hours"],
    ["minutes", "Mins"],
    ["seconds", "Secs"],
  ];

  return (
    <div className="countdown" role="timer" aria-label="Time until Christmas">
      {cells.map(([k, label]) => (
        <div className="count-cell" key={k}>
          <span className="count-num" key={t[k]}>{String(t[k]).padStart(2, "0")}</span>
          <span className="count-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
