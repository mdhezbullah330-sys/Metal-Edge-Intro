import { useState, useEffect } from "react";

export default function SplitDoorIntro() {
  const [isOpen, setIsOpen] = useState(false);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setIsOpen(true);
      setFlash(true);
    }, 1000);
    // fade the flash out after a short burst
    const t2 = setTimeout(() => setFlash(false), 1300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#000000",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <LeftPanel isOpen={isOpen} />
      <RightPanel isOpen={isOpen} />

      {/* Spike shimmer — bright white radial burst at top-centre when door opens */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "60vw",
          height: "55vh",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.38) 0%, rgba(220,220,255,0.12) 35%, transparent 65%)",
          opacity: flash ? 1 : 0,
          transition: flash
            ? "opacity 0.05s ease-in"   // snap ON instantly
            : "opacity 0.55s ease-out",  // slow fade OFF
          pointerEvents: "none",
          zIndex: 10,
        }}
      />
    </div>
  );
}

function LeftPanel({ isOpen }: { isOpen: boolean }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "50%",
        height: "100%",
        overflow: "hidden",
        transform: isOpen ? "translateX(-100%)" : "translateX(0)",
        transition: "transform 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
        zIndex: 2,
      }}
    >
      <LogoFrame side="left" />
    </div>
  );
}

function RightPanel({ isOpen }: { isOpen: boolean }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        width: "50%",
        height: "100%",
        overflow: "hidden",
        transform: isOpen ? "translateX(100%)" : "translateX(0)",
        transition: "transform 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
        zIndex: 2,
      }}
    >
      <LogoFrame side="right" />
    </div>
  );
}

function LogoFrame({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: isLeft ? 0 : "-100%",
        width: "200%",
        height: "100%",
        background: "#000000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img
        src="./logo.png"
        alt="Benja Hex"
        style={{
          width: "min(96vw, 148vh)",
          maxWidth: "1400px",
          height: "auto",
          objectFit: "contain",
          display: "block",
          userSelect: "none",
          pointerEvents: "none",
          transform: "translateY(-8%)",
          filter: "contrast(1.2) brightness(1.06) saturate(1.25)",
        }}
        draggable={false}
      />
    </div>
  );
}
