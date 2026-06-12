import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type StarSize = "sm" | "md" | "lg" | "xl";
type StarColor = "white" | "gold" | "cyan" | "lavender" | "purple";

const SIZE_PX: Record<StarSize, number> = { sm: 7, md: 11, lg: 16, xl: 24 };
const COLOR_CFG: Record<StarColor, { fill: string; glow: string; text: string }> = {
  white:   { fill: "#FFFFFF",  glow: "rgba(255,255,255,0.55)",  text: "#F8F4FF" },
  gold:    { fill: "#FFD700",  glow: "rgba(255,215,0,0.6)",     text: "#FFF4CC" },
  cyan:    { fill: "#7DF9FF",  glow: "rgba(125,249,255,0.55)",  text: "#7DF9FF" },
  lavender:{ fill: "#D8B4FE",  glow: "rgba(216,180,254,0.55)",  text: "#D8B4FE" },
  purple:  { fill: "#B57EDC",  glow: "rgba(181,126,220,0.55)",  text: "#B57EDC" },
};

export function InteractiveStar({
  x,
  y,
  size = "md",
  color = "white",
  label,
  description,
  subtext,
  faded = false,
  pulseDuration,
  onActivate,
  labelBelow = true,
}: {
  x: number;
  y: number;
  size?: StarSize;
  color?: StarColor;
  label: string;
  description: string;
  subtext?: string;
  faded?: boolean;
  pulseDuration?: number;
  onActivate?: () => void;
  labelBelow?: boolean;
}) {
  const [active, setActive] = useState(false);
  const [revealed, setRevealed] = useState(!faded);
  const px = SIZE_PX[size];
  const { fill, glow, text } = COLOR_CFG[color];
  const dur = pulseDuration ?? 2 + Math.random() * 1.5;

  const handleClick = () => {
    if (faded && !revealed) {
      setRevealed(true);
      onActivate?.();
    }
    setActive((v) => !v);
  };

  return (
    <div
      className="absolute"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: "translate(-50%, -50%)",
        zIndex: active ? 50 : 10,
      }}
    >
      {/* Outer pulse ring */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: px * 5,
          height: px * 5,
          top: -(px * 2),
          left: -(px * 2),
          background: `radial-gradient(circle, ${glow} 0%, transparent 70%)`,
        }}
        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.15, 0.5] }}
        transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Star core */}
      <motion.div
        onClick={handleClick}
        className="relative cursor-pointer rounded-full"
        style={{
          width: px,
          height: px,
          background: `radial-gradient(circle at 35% 35%, white 0%, ${fill} 60%)`,
          boxShadow: `0 0 ${px * 2}px ${glow}, 0 0 ${px}px ${fill}`,
          opacity: revealed ? 1 : 0.25,
          transition: "opacity 0.8s ease",
        }}
        whileHover={{ scale: 1.6, opacity: 1 }}
        animate={{
          boxShadow: [
            `0 0 ${px}px ${glow}, 0 0 ${px / 2}px ${fill}`,
            `0 0 ${px * 3}px ${glow}, 0 0 ${px}px ${fill}`,
            `0 0 ${px}px ${glow}, 0 0 ${px / 2}px ${fill}`,
          ],
        }}
        transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Label */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-none ${labelBelow ? "top-full mt-2" : "bottom-full mb-2"}`}
      >
        <span
          className="text-xs tracking-widest uppercase"
          style={{
            color: revealed ? text : "rgba(216,180,254,0.35)",
            fontFamily: "'Space Mono', monospace",
            fontSize: "9px",
            transition: "color 0.8s ease",
          }}
        >
          {label}
        </span>
      </div>

      {/* Glassmorphism tooltip */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            className="absolute z-50 bottom-full mb-8 left-1/2 -translate-x-1/2 w-64"
            style={{
              background: "rgba(5, 5, 20, 0.88)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: `1px solid ${glow.replace("0.55", "0.3")}`,
              borderRadius: "16px",
              padding: "18px 20px 16px",
              boxShadow: `0 0 40px rgba(138,43,226,0.18), 0 8px 32px rgba(0,0,0,0.5)`,
            }}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setActive(false); }}
              className="absolute top-2 right-3 text-white/30 hover:text-white/70 transition-colors"
              style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px" }}
            >
              ✕
            </button>
            <p
              className="text-xs tracking-widest uppercase mb-2"
              style={{ color: fill, fontFamily: "'Space Mono', monospace", fontSize: "9px" }}
            >
              {label}
            </p>
            <p
              className="text-sm leading-relaxed"
              style={{ fontFamily: "'Raleway', sans-serif", color: "#F0EAFF", fontWeight: 300 }}
            >
              {description}
            </p>
            {subtext && (
              <p
                className="text-xs mt-3 opacity-50"
                style={{ fontFamily: "'Space Mono', monospace", color: "#D8B4FE", fontSize: "9px" }}
              >
                {subtext}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
