import { useState, useEffect } from "react";

export default function SplitDoorIntro() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 1000);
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
      }}
    >
      <LeftPanel isOpen={isOpen} />
      <RightPanel isOpen={isOpen} />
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
          /* size: fill viewport well on all screens */
          width: "min(82vw, 126vh)",
          maxWidth: "1200px",
          height: "auto",
          objectFit: "contain",
          display: "block",
          userSelect: "none",
          pointerEvents: "none",
          /*
           * The image is 1104×896 — text "BENJA HEX" sits in the
           * lower 55 % of the image. Shift up so the text
           * lands visually in the centre of the viewport.
           */
          transform: "translateY(-8%)",
          /* Enhance sharpness, contrast and colour pop */
          filter: "contrast(1.2) brightness(1.06) saturate(1.25)",
        }}
        draggable={false}
      />
    </div>
  );
}
