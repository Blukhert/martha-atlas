import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { StarField } from "../components/StarField";
import { NavBar } from "../components/NavBar";

export default function BinaryStars() {
  const [elapsed, setElapsed] = useState(0);
  const rafRef = useRef<number>(0);
  const startRef = useRef(Date.now());

  useEffect(() => {
    const tick = () => {
      setElapsed((Date.now() - startRef.current) / 1000);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const ORBIT_RADIUS = 110;
  const PERIOD = 14; // seconds
  const angle = (elapsed / PERIOD) * Math.PI * 2;

  // Two stars orbiting shared center at (50%, 50%)
  const ax = Math.cos(angle) * ORBIT_RADIUS;
  const ay = Math.sin(angle) * ORBIT_RADIUS;
  const bx = Math.cos(angle + Math.PI) * ORBIT_RADIUS;
  const by = Math.sin(angle + Math.PI) * ORBIT_RADIUS;

  return (
    <div
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
      style={{ background: "radial-gradient(ellipse at 50% 50%, #060415 0%, #050510 70%)" }}
    >
      <StarField count={200} />

      {/* Center of mass glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: 12,
          height: 12,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.15)",
          boxShadow: "0 0 20px rgba(255,255,255,0.1)",
        }}
      />

      {/* Orbit trace ellipse */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: `calc(50% - ${ORBIT_RADIUS}px)`,
          top: `calc(50% - ${ORBIT_RADIUS}px)`,
          width: ORBIT_RADIUS * 2,
          height: ORBIT_RADIUS * 2,
          borderRadius: "50%",
          border: "1px dashed rgba(216,180,254,0.08)",
        }}
      />

      {/* Star A — Purple / Martha */}
      <div
        className="absolute"
        style={{
          left: `calc(50% + ${ax}px)`,
          top: `calc(50% + ${ay}px)`,
          transform: "translate(-50%, -50%)",
          zIndex: 20,
        }}
      >
        <motion.div
          animate={{
            boxShadow: [
              "0 0 30px rgba(106,13,173,0.7), 0 0 60px rgba(138,43,226,0.35)",
              "0 0 50px rgba(106,13,173,0.9), 0 0 100px rgba(138,43,226,0.5)",
              "0 0 30px rgba(106,13,173,0.7), 0 0 60px rgba(138,43,226,0.35)",
            ],
          }}
          transition={{ duration: 3.5, repeat: Infinity }}
          className="rounded-full"
          style={{
            width: 54,
            height: 54,
            background:
              "radial-gradient(circle at 38% 35%, #D8B4FE 0%, #8A2BE2 45%, #4A0080 100%)",
          }}
        />
        <p
          className="absolute top-full mt-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-center"
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "9px",
            letterSpacing: "0.2em",
            color: "#D8B4FE",
            textTransform: "uppercase",
          }}
        >
          Martha
        </p>
      </div>

      {/* Star B — Blue / The Astronomer */}
      <div
        className="absolute"
        style={{
          left: `calc(50% + ${bx}px)`,
          top: `calc(50% + ${by}px)`,
          transform: "translate(-50%, -50%)",
          zIndex: 20,
        }}
      >
        <motion.div
          animate={{
            boxShadow: [
              "0 0 30px rgba(30,80,200,0.7), 0 0 60px rgba(80,140,255,0.35)",
              "0 0 50px rgba(30,80,200,0.9), 0 0 100px rgba(80,140,255,0.5)",
              "0 0 30px rgba(30,80,200,0.7), 0 0 60px rgba(80,140,255,0.35)",
            ],
          }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 1.5 }}
          className="rounded-full"
          style={{
            width: 54,
            height: 54,
            background:
              "radial-gradient(circle at 38% 35%, #C0D8FF 0%, #3B6FD4 45%, #0A2060 100%)",
          }}
        />
        <p
          className="absolute top-full mt-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-center"
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "9px",
            letterSpacing: "0.2em",
            color: "#7DF9FF",
            textTransform: "uppercase",
          }}
        >
          The Astronomer
        </p>
      </div>

      {/* Ambient glow between stars */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: `calc(50% + ${(ax + bx) / 2}px)`,
          top: `calc(50% + ${(ay + by) / 2}px)`,
          transform: "translate(-50%, -50%)",
          width: 60,
          height: 60,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(181,126,220,0.12) 0%, transparent 70%)",
          transition: "left 0.05s linear, top 0.05s linear",
        }}
      />

      {/* Text block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1.2 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 text-center max-w-xl px-6"
      >
        <p
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
            color: "rgba(240,234,255,0.8)",
            fontWeight: 400,
            lineHeight: 1.8,
            letterSpacing: "0.03em",
          }}
        >
          Two independent stars, each complete on their own — drawn together
          not by collision, but by gravity. They orbit a shared center,
          never consuming one another, always in motion together.
        </p>
        <p
          className="mt-4"
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "13px",
            color: "rgba(216,180,254,0.45)",
            fontWeight: 300,
            letterSpacing: "0.1em",
            fontStyle: "italic",
          }}
        >
          This is what it means to travel through space while remaining yourself.
        </p>
      </motion.div>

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
          Constellation IV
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
          Binary Stars
        </h2>
      </motion.div>

      <NavBar />
    </div>
  );
}
