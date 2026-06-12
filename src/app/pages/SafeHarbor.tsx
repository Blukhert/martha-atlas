import { motion } from "motion/react";
import { StarField } from "../components/StarField";
import { ConstellationLines } from "../components/ConstellationLines";
import { InteractiveStar } from "../components/InteractiveStar";
import { NavBar } from "../components/NavBar";

const STARS = [
  {
    x: 35, y: 35,
    label: "Support",
    description: "Being there — not always with answers, but always with presence. A constant in every storm.",
    color: "lavender" as const,
    size: "md" as const,
  },
  {
    x: 62, y: 28,
    label: "Encouragement",
    description: "The way she makes you believe a little more in yourself than you did the moment before she spoke.",
    color: "white" as const,
    size: "sm" as const,
  },
  {
    x: 75, y: 55,
    label: "Shared Conversations",
    description: "Hours that vanish. Topics that wander. The kind of conversation you don't want to end.",
    color: "cyan" as const,
    size: "md" as const,
  },
  {
    x: 45, y: 68,
    label: "Gratitude",
    description: "For every small thing. For showing up. For being exactly as she is.",
    color: "gold" as const,
    size: "sm" as const,
  },
  {
    x: 25, y: 58,
    label: "Trust",
    description: "The quiet confidence that what is said here stays here — and that what is felt here is safe.",
    color: "purple" as const,
    size: "md" as const,
  },
];

const LINES = [
  { x1: 35, y1: 35, x2: 62, y2: 28 },
  { x1: 62, y1: 28, x2: 75, y2: 55 },
  { x1: 75, y1: 55, x2: 45, y2: 68 },
  { x1: 45, y1: 68, x2: 25, y2: 58 },
  { x1: 25, y1: 58, x2: 35, y2: 35 },
];

export default function SafeHarbor() {
  return (
    <div
      className="relative w-full h-screen overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 48% 48%, #07061a 0%, #050510 75%)",
      }}
    >
      <StarField count={140} />
      <ConstellationLines lines={LINES} color="rgba(181,126,220,0.3)" delay={0.2} />

      {/* Very gentle nebula */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 3 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(106,13,173,0.06) 0%, transparent 75%)",
        }}
      />

      {STARS.map((star, i) => (
        <InteractiveStar key={i} {...star} />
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
          Constellation V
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
          Safe Harbor
        </h2>
        <p
          className="mt-2"
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "13px",
            color: "rgba(216,180,254,0.55)",
            fontWeight: 300,
            fontStyle: "italic",
          }}
        >
          A place to rest between the stars
        </p>
      </motion.div>

      <NavBar />
    </div>
  );
}
