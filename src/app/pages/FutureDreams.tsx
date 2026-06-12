import { useState } from "react";
import { motion } from "motion/react";
import { StarField } from "../components/StarField";
import { ConstellationLines } from "../components/ConstellationLines";
import { InteractiveStar } from "../components/InteractiveStar";
import { NavBar } from "../components/NavBar";

const STARS = [
  {
    x: 30, y: 30,
    label: "Graduation",
    description: "The day she walks across that stage — all the effort, all the late nights, all the sacrifice made visible in a single triumphant moment.",
    color: "gold" as const,
    size: "md" as const,
  },
  {
    x: 65, y: 25,
    label: "Adventures",
    description: "Trips not yet taken. Roads not yet driven. All the places the world has been quietly keeping for you both.",
    color: "cyan" as const,
    size: "md" as const,
  },
  {
    x: 78, y: 58,
    label: "Future Memories",
    description: "The moments that haven't happened yet — but already feel inevitable. The stories you'll tell years from now.",
    color: "lavender" as const,
    size: "lg" as const,
  },
  {
    x: 40, y: 68,
    label: "Shared Goals",
    description: "Dreams that grew bigger when there were two people dreaming them — futures that only exist because you both chose to build toward them.",
    color: "white" as const,
    size: "md" as const,
  },
  {
    x: 22, y: 55,
    label: "Future Celebrations",
    description: "Every milestone still ahead. Every reason to gather, to laugh, to raise something in honor of how far you've come.",
    color: "purple" as const,
    size: "sm" as const,
  },
];

const LINES = [
  { x1: 30, y1: 30, x2: 65, y2: 25 },
  { x1: 65, y1: 25, x2: 78, y2: 58 },
  { x1: 78, y1: 58, x2: 40, y2: 68 },
  { x1: 40, y1: 68, x2: 22, y2: 55 },
  { x1: 22, y1: 55, x2: 30, y2: 30 },
];

export default function FutureDreams() {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  const handleReveal = (i: number) => {
    setRevealed((prev) => new Set([...prev, i]));
  };

  const allRevealed = revealed.size >= STARS.length;

  return (
    <div
      className="relative w-full h-screen overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 48%, #060818 0%, #050510 72%)",
      }}
    >
      <StarField count={160} />

      {/* Brightening background as more stars are revealed */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          opacity: revealed.size / STARS.length,
        }}
        transition={{ duration: 1.2 }}
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(106,13,173,0.15) 0%, rgba(138,43,226,0.06) 60%, transparent 80%)",
        }}
      />

      {revealed.size > 0 && (
        <ConstellationLines lines={LINES.slice(0, revealed.size)} color="rgba(216,180,254,0.25)" delay={0} />
      )}

      {STARS.map((star, i) => (
        <InteractiveStar
          key={i}
          {...star}
          faded={!revealed.has(i)}
          onActivate={() => handleReveal(i)}
        />
      ))}

      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="absolute top-10 left-1/2 -translate-x-1/2 text-center"
      >
        <p
          className="tracking-[0.3em] uppercase mb-2"
          style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "#B57EDC" }}
        >
          Constellation VI
        </p>
        <h2
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            color: "#F0EAFF",
            fontWeight: 600,
            letterSpacing: "0.08em",
          }}
        >
          Future Dreams Cluster
        </h2>
        <p
          className="mt-2"
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "13px",
            color: "rgba(216,180,254,0.55)",
            fontWeight: 300,
          }}
        >
          The future becomes brighter as each star is discovered
        </p>
      </motion.div>

      {/* Progress */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="flex gap-2">
          {STARS.map((_, i) => (
            <div
              key={i}
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: revealed.has(i) ? "#D8B4FE" : "rgba(216,180,254,0.15)",
                boxShadow: revealed.has(i) ? "0 0 8px rgba(216,180,254,0.6)" : "none",
                transition: "all 0.6s ease",
              }}
            />
          ))}
        </div>
        <p
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "9px",
            letterSpacing: "0.15em",
            color: "rgba(216,180,254,0.4)",
            textTransform: "uppercase",
          }}
        >
          {revealed.size} / {STARS.length} discovered
        </p>
      </motion.div>

      {/* Completion message */}
      {allRevealed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 flex items-end justify-center pb-32 pointer-events-none"
        >
          <p
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(0.9rem, 1.8vw, 1.1rem)",
              color: "rgba(216,180,254,0.7)",
              letterSpacing: "0.08em",
              fontStyle: "italic",
            }}
          >
            The future is fully illuminated.
          </p>
        </motion.div>
      )}

      <NavBar />
    </div>
  );
}
