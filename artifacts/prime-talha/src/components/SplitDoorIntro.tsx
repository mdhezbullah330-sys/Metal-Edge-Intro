import { useState, useEffect } from "react";

export default function SplitDoorIntro() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#000000",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <LeftPanel isOpen={isOpen} />
      <RightPanel isOpen={isOpen} />

      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "1px",
          height: "100%",
          background:
            "linear-gradient(to bottom, transparent 5%, rgba(70,0,0,0.5) 30%, rgba(140,8,8,0.25) 50%, rgba(70,0,0,0.5) 70%, transparent 95%)",
          opacity: isOpen ? 0 : 1,
          transition: "opacity 0.4s ease",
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
      <LogoImage side="left" />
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
      <LogoImage side="right" />
    </div>
  );
}

function LogoImage({ side }: { side: "left" | "right" }) {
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
        alt="Prime Talha"
        style={{
          width: "min(85.5vw, 153vh)",
          maxWidth: "1260px",
          height: "auto",
          objectFit: "contain",
          display: "block",
          userSelect: "none",
          pointerEvents: "none",
          filter:
            "drop-shadow(0 0 60px rgba(110, 0, 0, 0.35)) drop-shadow(0 0 120px rgba(70, 0, 0, 0.2))",
        }}
        draggable={false}
      />
    </div>
  );
}
