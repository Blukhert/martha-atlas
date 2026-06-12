import { motion } from "motion/react";
import { StarField } from "../components/StarField";
import { InteractiveStar } from "../components/InteractiveStar";
import { NavBar } from "../components/NavBar";

const TRAITS = [
  {
    x: 20, y: 38,
    label: "Kindness",
    description: "An effortless warmth that makes everyone around her feel seen, valued, and a little more at home in the world.",
    color: "lavender" as const,
    size: "md" as const,
  },
  {
    x: 47, y: 22,
    label: "Humor",
    description: "The kind of wit that catches you off guard — perfectly timed, wonderfully original, and never at anyone's expense.",
    color: "gold" as const,
    size: "md" as const,
  },
  {
    x: 73, y: 30,
    label: "Intelligence",
    description: "A mind that moves thoughtfully and curiously through the world, finding depth where others find surface.",
    color: "cyan" as const,
    size: "lg" as const,
  },
  {
    x: 78, y: 58,
    label: "Strength",
    description: "Quiet, steady, and unassuming — the kind of inner resolve that holds firm even when everything else shifts.",
    color: "white" as const,
    size: "md" as const,
  },
  {
    x: 50, y: 70,
    label: "Creativity",
    description: "She sees the world differently — and she makes the world better by sharing how she sees it.",
    color: "purple" as const,
    size: "md" as const,
  },
  {
    x: 22, y: 62,
    label: "Unique Traits",
    description: "The specific, irreplaceable details that make her her — too numerous to list, impossible to replicate.",
    color: "lavender" as const,
    size: "sm" as const,
  },
];

export default function PurpleNebula() {
  return (
    <div
      className="relative w-full h-screen overflow-hidden"
      style={{ background: "#050510" }}
    >
      <StarField count={150} particles />

      {/* Large purple nebula cloud */}
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 70% at 50% 50%, rgba(106,13,173,0.3) 0%, rgba(138,43,226,0.14) 40%, transparent 75%),
            radial-gradient(ellipse 40% 30% at 30% 40%, rgba(181,126,220,0.2) 0%, transparent 60%),
            radial-gradient(ellipse 35% 25% at 70% 60%, rgba(106,13,173,0.18) 0%, transparent 60%)
          `,
        }}
      />

      {/* Animated nebula drift */}
      <motion.div
        animate={{
          x: [0, 12, -8, 0],
          y: [0, -8, 6, 0],
          opacity: [0.5, 0.7, 0.5, 0.5],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 35% at 60% 35%, rgba(138,43,226,0.12) 0%, transparent 65%)",
        }}
      />

      {TRAITS.map((trait, i) => (
        <InteractiveStar key={i} {...trait} />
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
          Constellation II
        </p>
        <h2
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            color: "#F0EAFF",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textShadow: "0 0 40px rgba(138,43,226,0.5)",
          }}
        >
          The Purple Nebula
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
          Who Martha is — a nebula of extraordinary traits
        </p>
      </motion.div>

      <NavBar />
    </div>
  );
}
