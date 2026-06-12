import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { StarField } from "../components/StarField";
import { NavBar } from "../components/NavBar";

interface OrbitItem {
  label: string;
  description: string;
  radius: number;
  duration: number;
  startAngle: number;
  color: string;
  glow: string;
  size: number;
}

const ORBIT_ITEMS: OrbitItem[] = [
  {
    label: "Hope",
    description: "The fragile, luminous belief that maybe — just maybe — she might feel it too.",
    radius: 155, duration: 32, startAngle: 0,
    color: "#D8B4FE", glow: "rgba(216,180,254,0.7)", size: 14,
  },
  {
    label: "Nervousness",
    description: "Heart louder than words. Hands rehearsing what the voice was too afraid to say.",
    radius: 120, duration: 26, startAngle: 60,
    color: "#7DF9FF", glow: "rgba(125,249,255,0.7)", size: 13,
  },
  {
    label: "Courage",
    description: "The decision to speak — knowing the silence was safer but saying it anyway.",
    radius: 175, duration: 40, startAngle: 120,
    color: "#FFD700", glow: "rgba(255,215,0,0.7)", size: 15,
  },
  {
    label: "The Question",
    description: "Three words. A universe held in three syllables. Will you — ?",
    radius: 135, duration: 30, startAngle: 180,
    color: "#FFFFFF", glow: "rgba(255,255,255,0.7)", size: 14,
  },
  {
    label: "The Answer",
    description: "She said yes. Just yes — and the entire sky rearranged itself.",
    radius: 160, duration: 36, startAngle: 240,
    color: "#FFD700", glow: "rgba(255,215,0,0.9)", size: 17,
  },
  {
    label: "Happiness",
    description: "What comes after — bright, warm, unhurried. The feeling that has no ceiling.",
    radius: 130, duration: 30, startAngle: 300,
    color: "#B57EDC", glow: "rgba(181,126,220,0.7)", size: 14,
  },
];

function OrbitalBody({ item, elapsed }: { item: OrbitItem; elapsed: number }) {
  const [tooltip, setTooltip] = useState(false);
  const angle = ((item.startAngle + (elapsed / item.duration) * 360) * Math.PI) / 180;
  const x = Math.cos(angle) * item.radius;
  const y = Math.sin(angle) * item.radius;

  return (
    <div
      style={{
        position: "absolute",
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: "translate(-50%, -50%)",
        zIndex: tooltip ? 50 : 10,
      }}
    >
      {/* Outer pulse */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: item.size * 4,
          height: item.size * 4,
          top: -(item.size * 1.5),
          left: -(item.size * 1.5),
          background: `radial-gradient(circle, ${item.glow} 0%, transparent 70%)`,
        }}
        animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.15, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />

      <div
        onClick={() => setTooltip((v) => !v)}
        whileHover={{
          scale: 1.35,
          boxShadow: `0 0 ${item.size * 4}px ${item.glow}`,
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
        className="relative cursor-pointer rounded-full"
        style={{
          width: item.size,
          height: item.size,
          background: `radial-gradient(circle at 35% 35%, white, ${item.color})`,
          boxShadow: `0 0 ${item.size * 2}px ${item.glow}`,
          cursor: "pointer",
        }}
      />

      <div
        className="absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-none"
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "8px",
          letterSpacing: "0.1em",
          color: item.color,
          textTransform: "uppercase",
          opacity: 0.85,
        }}
      >
        {item.label}
      </div>

      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            className="absolute z-50 bottom-full mb-8 left-1/2 -translate-x-1/2 w-56"
            style={{
              background: "rgba(5,5,20,0.9)",
              backdropFilter: "blur(16px)",
              border: `1px solid ${item.glow.replace("0.7", "0.35")}`,
              borderRadius: "14px",
              padding: "16px 18px",
              boxShadow: `0 0 32px rgba(138,43,226,0.2)`,
            }}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setTooltip(false); }}
              style={{ position: "absolute", top: 6, right: 10, color: "rgba(255,255,255,0.3)", fontFamily: "'Space Mono',monospace", fontSize: 10, cursor: "pointer" }}
            >✕</button>
            <p style={{ fontFamily: "'Space Mono',monospace", fontSize: 8, color: item.color, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>{item.label}</p>
            <p style={{ fontFamily: "'Raleway',sans-serif", fontSize: 13, color: "#F0EAFF", fontWeight: 300, lineHeight: 1.6 }}>{item.description}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function YesSystem() {
  const [elapsed, setElapsed] = useState(0);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(Date.now());

  useEffect(() => {
    const tick = () => {
      setElapsed((Date.now() - startRef.current) / 1000);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
      style={{
        background:
          "radial-gradient(ellipse at 50% 50%, #120800 0%, #050510 65%)",
      }}
    >
      <StarField count={160} />

      {/* Orbital ring traces */}
      <div className="absolute pointer-events-none" style={{ left: "50%", top: "50%" }}>
        {ORBIT_ITEMS.map((item, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: item.radius * 2,
              height: item.radius * 2,
              left: -item.radius,
              top: -item.radius,
              border: `1px solid rgba(216,180,254,0.06)`,
            }}
          />
        ))}
      </div>

      {/* Central YES star */}
      <div className="relative z-20 flex flex-col items-center justify-center">
        <motion.div
          animate={{
            boxShadow: [
              "0 0 40px rgba(255,215,0,0.4), 0 0 80px rgba(255,180,0,0.2), 0 0 160px rgba(255,140,0,0.1)",
              "0 0 60px rgba(255,215,0,0.7), 0 0 120px rgba(255,180,0,0.35), 0 0 240px rgba(255,140,0,0.15)",
              "0 0 40px rgba(255,215,0,0.4), 0 0 80px rgba(255,180,0,0.2), 0 0 160px rgba(255,140,0,0.1)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center justify-center rounded-full"
          style={{
            width: 100,
            height: 100,
            background:
              "radial-gradient(circle at 40% 40%, #FFF4CC 0%, #FFD700 40%, #E8A000 80%)",
          }}
        >
          <span
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "22px",
              fontWeight: 700,
              color: "#0B0B1F",
              letterSpacing: "0.1em",
            }}
          >
            YES
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "12px",
            color: "rgba(255,244,204,0.55)",
            fontWeight: 300,
            letterSpacing: "0.15em",
            marginTop: 12,
            textTransform: "uppercase",
          }}
        >
          The Day Everything Changed
        </motion.p>
      </div>

      {/* Orbiting planets */}
      <div className="absolute inset-0 pointer-events-none" style={{ pointerEvents: "none" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "all" }}>
          {ORBIT_ITEMS.map((item, i) => (
            <OrbitalBody key={i} item={item} elapsed={elapsed} />
          ))}
        </div>
      </div>

      {/* Golden ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 30% 30% at 50% 50%, rgba(255,215,0,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="absolute top-10 left-1/2 -translate-x-1/2 text-center"
      >
        <p
          className="tracking-[0.3em] uppercase mb-2"
          style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "#FFD700", opacity: 0.7 }}
        >
          Constellation III
        </p>
        <h2
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            color: "#FFF4CC",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textShadow: "0 0 40px rgba(255,215,0,0.4)",
          }}
        >
          The YES System
        </h2>
        <p
          className="mt-2"
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "13px",
            color: "rgba(255,244,204,0.5)",
            fontWeight: 300,
          }}
        >
          Click each orbiting star to explore the moment
        </p>
      </motion.div>

      <NavBar />
    </div>
  );
}
