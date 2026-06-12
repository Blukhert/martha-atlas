import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { StarField } from "../components/StarField";
import { ConstellationLines } from "../components/ConstellationLines";

const HERO_LINES = [
  { x1: 38, y1: 42, x2: 50, y2: 35 },
  { x1: 50, y1: 35, x2: 62, y2: 42 },
  { x1: 62, y1: 42, x2: 58, y2: 55 },
  { x1: 58, y1: 55, x2: 42, y2: 55 },
  { x1: 42, y1: 55, x2: 38, y2: 42 },
  { x1: 38, y1: 42, x2: 62, y2: 42 },
  { x1: 50, y1: 35, x2: 50, y2: 20 },
];

export default function Landing() {
  const navigate = useNavigate();
  const [showLines, setShowLines] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowLines(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center"
      style={{ background: "radial-gradient(ellipse at 50% 60%, #0f0525 0%, #050510 70%)" }}
    >
      <StarField count={260} />

      {/* Large nebula glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 3 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 55%, rgba(106,13,173,0.18) 0%, rgba(138,43,226,0.08) 50%, transparent 80%)",
        }}
      />

      {/* Constellation sketch overlay */}
      {showLines && <ConstellationLines lines={HERO_LINES} delay={0} color="rgba(216,180,254,0.35)" />}

      {/* Small decorative star dots on the constellation */}
      {showLines && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 pointer-events-none"
        >
          {[
            [38, 42], [50, 35], [62, 42], [58, 55], [42, 55], [50, 20],
          ].map(([x, y], i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.12 + 0.5, duration: 0.4 }}
              className="absolute rounded-full"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: i === 5 ? 6 : 4,
                height: i === 5 ? 6 : 4,
                transform: "translate(-50%, -50%)",
                background: "#D8B4FE",
                boxShadow: "0 0 8px rgba(216,180,254,0.8)",
              }}
            />
          ))}
        </motion.div>
      )}

      {/* Title block */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <p
            className="tracking-[0.3em] uppercase mb-4"
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "11px",
              color: "#B57EDC",
              opacity: 0.8,
            }}
          >
            A celestial atlas
          </p>
          <h1
            className="mb-4"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "0.05em",
              lineHeight: 1.15,
              textShadow: "0 0 60px rgba(181,126,220,0.4), 0 0 120px rgba(106,13,173,0.3)",
            }}
          >
            The Martha<br />Constellation Atlas
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
            fontWeight: 300,
            color: "#C4AADC",
            maxWidth: 480,
            lineHeight: 1.7,
            marginBottom: "2.5rem",
          }}
        >
          A celestial record of the stars that changed one astronomer's universe.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.0, duration: 0.8 }}
          onClick={() => navigate("/first-light")}
          whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(138,43,226,0.5)" }}
          whileTap={{ scale: 0.97 }}
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "13px",
            letterSpacing: "0.25em",
            color: "#F0EAFF",
            background: "rgba(106,13,173,0.28)",
            border: "1px solid rgba(181,126,220,0.5)",
            borderRadius: "50px",
            padding: "14px 42px",
            cursor: "pointer",
            backdropFilter: "blur(8px)",
            boxShadow: "0 0 20px rgba(138,43,226,0.2)",
            transition: "box-shadow 0.3s ease",
          }}
        >
          BEGIN EXPLORATION
        </motion.button>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: "linear-gradient(transparent, rgba(5,5,16,0.8))" }}
      />

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "9px",
          letterSpacing: "0.2em",
          color: "rgba(216,180,254,0.4)",
          textTransform: "uppercase",
        }}
      >
        Eight Constellations Await
      </motion.div>
    </div>
  );
}
