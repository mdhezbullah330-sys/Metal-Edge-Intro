import { useState, useEffect } from "react";

export default function SplitDoorIntro() {
  const [isOpen, setIsOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `@import url('https://fonts.googleapis.com/css2?family=Metal+Mania&display=swap');`;
    document.head.appendChild(style);
    setTimeout(() => setReady(true), 400);
    const timer = setTimeout(() => setIsOpen(true), 900);
    return () => clearTimeout(timer);
  }, []);

  if (!ready) return <div style={{ width: "100vw", height: "100vh", background: "#000" }} />;

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#000", overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex" }}>
        <HalfPanel side="left" isOpen={isOpen} />
        <HalfPanel side="right" isOpen={isOpen} />
      </div>
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: "1px", height: "100%",
        background: "linear-gradient(to bottom, transparent 5%, rgba(60,0,0,0.6) 25%, rgba(130,10,10,0.3) 50%, rgba(60,0,0,0.6) 75%, transparent 95%)",
        opacity: isOpen ? 0 : 1, transition: "opacity 0.3s", pointerEvents: "none", zIndex: 10,
      }} />
    </div>
  );
}

function HalfPanel({ side, isOpen }: { side: "left" | "right"; isOpen: boolean }) {
  const L = side === "left";
  return (
    <div style={{
      width: "50%", height: "100%", overflow: "hidden",
      transform: isOpen ? `translateX(${L ? "-100%" : "100%"})` : "translateX(0)",
      transition: "transform 1s cubic-bezier(0.4, 0, 0.2, 1)",
    }}>
      <div style={{
        width: "200%", height: "100%",
        ...(L ? {} : { marginLeft: "-100%" }),
        display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
      }}>
        <Artwork />
      </div>
    </div>
  );
}

function Artwork() {
  return (
    <div style={{
      width: "100vw", height: "100vh",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      position: "relative", background: "#000",
    }}>
      <BgScratches />
      <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Daggers />
        <div style={{
          display: "flex", alignItems: "center",
          gap: "clamp(10px, 2.5vw, 40px)",
          marginTop: "-20px", position: "relative", zIndex: 2,
        }}>
          <MetalWord text="PRIME" />
          <MetalWord text="TALHA" />
        </div>
        <FineScratches />
      </div>
    </div>
  );
}

function Daggers() {
  return (
    <svg viewBox="0 0 500 520" style={{
      width: "clamp(220px, 30vw, 440px)", height: "auto",
      marginBottom: "0px", zIndex: 1,
      filter: "drop-shadow(0 0 20px rgba(150,150,150,0.12))",
    }}>
      <defs>
        <linearGradient id="bld" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#444" />
          <stop offset="15%" stopColor="#999" />
          <stop offset="40%" stopColor="#ddd" />
          <stop offset="60%" stopColor="#bbb" />
          <stop offset="85%" stopColor="#555" />
          <stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
        <linearGradient id="bldH" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#111" />
          <stop offset="30%" stopColor="#999" />
          <stop offset="50%" stopColor="#e0e0e0" />
          <stop offset="70%" stopColor="#888" />
          <stop offset="100%" stopColor="#111" />
        </linearGradient>
        <linearGradient id="hlite" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="44%" stopColor="rgba(255,255,255,0.05)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.45)" />
          <stop offset="56%" stopColor="rgba(255,255,255,0.05)" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
        <filter id="spGl">
          <feGaussianBlur stdDeviation="2.5" result="g" />
          <feMerge><feMergeNode in="g" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {[
        { cx: 250, t: 5, b: 410, w: 6 },
        { cx: 202, t: 48, b: 400, w: 5 },
        { cx: 298, t: 48, b: 400, w: 5 },
        { cx: 160, t: 90, b: 388, w: 4.5 },
        { cx: 340, t: 90, b: 388, w: 4.5 },
        { cx: 226, t: 30, b: 405, w: 3.8 },
        { cx: 274, t: 30, b: 405, w: 3.8 },
        { cx: 180, t: 68, b: 394, w: 3.5 },
        { cx: 320, t: 68, b: 394, w: 3.5 },
      ].map((d, i) => (
        <g key={i} filter="url(#spGl)">
          <path d={`M${d.cx},${d.t} L${d.cx - d.w},${d.b - 55} L${d.cx},${d.b} L${d.cx + d.w},${d.b - 55} Z`} fill="url(#bld)" stroke="url(#bldH)" strokeWidth="0.5" />
          <path d={`M${d.cx},${d.t} L${d.cx + 0.4},${d.b - 55} L${d.cx},${d.b} L${d.cx - 0.4},${d.b - 55} Z`} fill="url(#hlite)" opacity="0.65" />
        </g>
      ))}

      {[
        "M218,285 C195,302 168,315 148,325 C170,318 198,304 218,292 Z",
        "M282,285 C305,302 332,315 352,325 C330,318 302,304 282,292 Z",
        "M222,318 C200,338 178,352 158,362 C180,355 205,340 222,324 Z",
        "M278,318 C300,338 322,352 342,362 C320,355 295,340 278,324 Z",
        "M228,260 C212,270 195,278 178,284 C198,280 215,272 228,264 Z",
        "M272,260 C288,270 305,278 322,284 C302,280 285,272 272,264 Z",
        "M232,348 C212,368 192,382 175,392 C195,385 215,370 232,354 Z",
        "M268,348 C288,368 308,382 325,392 C305,385 285,370 268,354 Z",
        "M210,300 C190,312 168,322 148,330 C170,325 192,314 210,304 Z",
        "M290,300 C310,312 332,322 352,330 C330,325 308,314 290,304 Z",
        "M238,335 C222,348 205,360 188,368 C208,362 225,350 238,340 Z",
        "M262,335 C278,348 295,360 312,368 C292,362 275,350 262,340 Z",
      ].map((d, i) => (
        <path key={`th${i}`} d={d} fill="url(#bldH)" stroke="#3a3a3a" strokeWidth="0.3" opacity="0.5" />
      ))}

      {[
        "M245,408 L244,465 L245,505 L246,465 Z",
        "M255,408 L254,465 L255,505 L256,465 Z",
        "M235,412 L234,458 L235,488 L236,458 Z",
        "M265,412 L264,458 L265,488 L266,458 Z",
        "M250,404 L249,478 L250,520 L251,478 Z",
      ].map((d, i) => (
        <path key={`dr${i}`} d={d} fill="url(#bld)" stroke="#333" strokeWidth="0.3" opacity="0.35" />
      ))}
    </svg>
  );
}

function MetalWord({ text }: { text: string }) {
  const base: React.CSSProperties = {
    fontFamily: "'Metal Mania', cursive",
    fontSize: "clamp(56px, 12vw, 160px)",
    fontWeight: 400,
    letterSpacing: "0.06em",
    lineHeight: 1,
    whiteSpace: "nowrap",
  };

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <span style={{
        ...base, position: "absolute", top: "5px", left: "5px",
        color: "#050000", filter: "blur(12px)", opacity: 0.9,
      }}>{text}</span>

      <span style={{
        ...base, position: "absolute", top: "2px", left: "2px",
        color: "#1a0303", filter: "blur(4px)", opacity: 0.85,
      }}>{text}</span>

      <span style={{
        ...base,
        color: "transparent",
        backgroundImage: `linear-gradient(
          175deg,
          #b01818 0%,
          #8b0e0e 12%,
          #5a0505 28%,
          #7b0a0a 42%,
          #a01515 52%,
          #8b0e0e 62%,
          #5a0505 75%,
          #3a0202 88%,
          #1a0000 100%
        )`,
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        position: "relative",
        filter: "drop-shadow(0 0 25px rgba(130,0,0,0.45)) drop-shadow(0 0 50px rgba(80,0,0,0.25))",
      }}>{text}</span>

      <span style={{
        ...base,
        position: "absolute", top: 0, left: 0,
        color: "transparent",
        backgroundImage: "linear-gradient(160deg, rgba(220,50,50,0.3) 0%, transparent 20%, rgba(180,25,25,0.15) 45%, transparent 55%, rgba(140,10,10,0.1) 80%, transparent 100%)",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        pointerEvents: "none",
      }}>{text}</span>

      <span style={{
        ...base,
        position: "absolute", top: "-1px", left: "0px",
        color: "transparent",
        backgroundImage: "linear-gradient(140deg, transparent 10%, rgba(255,80,80,0.12) 30%, rgba(255,120,120,0.06) 50%, rgba(220,40,40,0.08) 70%, transparent 90%)",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        pointerEvents: "none",
      }}>{text}</span>
    </div>
  );
}

function FineScratches() {
  const rng = seededRng(42);
  const els: JSX.Element[] = [];

  for (let i = 0; i < 80; i++) {
    const region = rng();
    let x: number, y: number;
    if (region < 0.4) {
      x = -45 + rng() * 90;
      y = -30 + rng() * 30;
    } else if (region < 0.8) {
      x = -45 + rng() * 90;
      y = 5 + rng() * 30;
    } else {
      x = -45 + rng() * 90;
      y = -15 + rng() * 35;
    }

    const len = 3 + rng() * 15;
    const angle = (rng() - 0.5) * 40;
    const isCrimson = rng() > 0.45;
    const c = isCrimson
      ? `rgba(${75 + Math.floor(rng() * 65)},${Math.floor(rng() * 14)},${Math.floor(rng() * 14)},${0.1 + rng() * 0.2})`
      : `rgba(${100 + Math.floor(rng() * 70)},${100 + Math.floor(rng() * 70)},${100 + Math.floor(rng() * 70)},${0.04 + rng() * 0.08})`;

    els.push(
      <div key={i} style={{
        position: "absolute",
        left: `${50 + x}%`, top: `${50 + y}%`,
        width: `${len}vw`, height: "1px",
        background: c,
        transform: `rotate(${angle}deg)`,
        opacity: 0.25 + rng() * 0.45,
        pointerEvents: "none",
      }} />
    );
  }

  return <div style={{ position: "absolute", inset: "-50%", pointerEvents: "none", zIndex: 3 }}>{els}</div>;
}

function BgScratches() {
  const rng = seededRng(77);
  const els: JSX.Element[] = [];
  for (let i = 0; i < 55; i++) {
    const isCrimson = rng() > 0.55;
    els.push(
      <div key={i} style={{
        position: "absolute",
        left: `${rng() * 100}%`, top: `${rng() * 100}%`,
        width: `${20 + rng() * 200}px`, height: "1px",
        background: isCrimson
          ? `rgba(${55 + Math.floor(rng() * 55)},${Math.floor(rng() * 8)},${Math.floor(rng() * 8)},${0.035 + rng() * 0.07})`
          : `rgba(${80 + Math.floor(rng() * 60)},${80 + Math.floor(rng() * 60)},${80 + Math.floor(rng() * 60)},${0.012 + rng() * 0.03})`,
        transform: `rotate(${rng() * 360}deg)`,
        opacity: 0.2 + rng() * 0.35,
        pointerEvents: "none",
      }} />
    );
  }
  return <>{els}</>;
}

function seededRng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
