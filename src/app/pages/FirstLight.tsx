import { motion } from "motion/react";
import { StarField } from "../components/StarField";
import { ConstellationLines } from "../components/ConstellationLines";
import { InteractiveStar } from "../components/InteractiveStar";
import { NavBar } from "../components/NavBar";

const STARS = [
  {
    x: 28, y: 38,
    label: "First Conversation",
    description: "The first words exchanged — a moment that seemed ordinary but would later feel like the opening line of something extraordinary.",
    subtext: "RA 04h 31m · DEC +16°",
    color: "lavender" as const,
    size: "md" as const,
  },
  {
    x: 55, y: 25,
    label: "First Laugh",
    description: "Something she said made the whole room feel lighter. That laugh — genuine, unguarded — rewrote everything.",
    subtext: "RA 05h 12m · DEC +22°",
    color: "white" as const,
    size: "md" as const,
  },
  {
    x: 72, y: 52,
    label: "First Time She Stood Out",
    description: "Among everything and everyone, there she was — unmistakably herself. The moment she became impossible to overlook.",
    subtext: "RA 06h 08m · DEC +14°",
    color: "gold" as const,
    size: "lg" as const,
  },
  {
    x: 38, y: 65,
    label: "Realizing Feelings",
    description: "The quiet realization that arrived slowly then all at once — that this was more than coincidence, more than chance.",
    subtext: "RA 04h 55m · DEC +09°",
    color: "cyan" as const,
    size: "md" as const,
  },
];

const LINES = [
  { x1: 28, y1: 38, x2: 55, y2: 25 },
  { x1: 55, y1: 25, x2: 72, y2: 52 },
  { x1: 72, y1: 52, x2: 38, y2: 65 },
  { x1: 38, y1: 65, x2: 28, y2: 38 },
];

export default function FirstLight() {
  return (
    <div
      className="relative w-full h-screen overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 40% 40%, #0a0818 0%, #050510 75%)" }}
    >
      <StarField count={180} />
      <ConstellationLines lines={LINES} delay={0.3} />

      {STARS.map((star, i) => (
        <InteractiveStar key={i} {...star} />
      ))}

      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute top-10 left-1/2 -translate-x-1/2 text-center"
      >
        <p
          className="tracking-[0.3em] uppercase mb-2"
          style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "#B57EDC" }}
        >
          Constellation I
        </p>
        <h2
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            color: "#F0EAFF",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textShadow: "0 0 30px rgba(181,126,220,0.3)",
          }}
        >
          First Light
        </h2>
        <p
          className="mt-2"
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "13px",
            color: "rgba(216,180,254,0.6)",
            fontWeight: 300,
          }}
        >
          The beginning of the story — tap each star to recall
        </p>
      </motion.div>

      {/* Faint nebula hint */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 45%, rgba(106,13,173,0.06) 0%, transparent 80%)",
        }}
      />

      <NavBar />
    </div>
  );
}
