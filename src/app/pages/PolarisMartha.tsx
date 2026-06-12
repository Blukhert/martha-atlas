import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { StarField } from "../components/StarField";
import { NavBar } from "../components/NavBar";

interface MiniStar { x: number; y: number; label: string; color: string; size: number; }
interface MiniConstellation { name: string; stars: MiniStar[]; lines: [number, number][]; color: string; }

const CONSTELLATIONS: MiniConstellation[] = [
  {
    name: "First Light",
    color: "#D8B4FE",
    stars: [
      { x: 12, y: 22, label: "", color: "#D8B4FE", size: 4 },
      { x: 20, y: 16, label: "", color: "#FFFFFF", size: 3 },
      { x: 27, y: 23, label: "", color: "#FFD700", size: 4 },
      { x: 18, y: 30, label: "", color: "#7DF9FF", size: 3 },
    ],
    lines: [[0,1],[1,2],[2,3],[3,0]],
  },
  {
    name: "Purple Nebula",
    color: "#B57EDC",
    stars: [
      { x: 72, y: 20, label: "", color: "#D8B4FE", size: 3 },
      { x: 80, y: 14, label: "", color: "#FFD700", size: 4 },
      { x: 88, y: 22, label: "", color: "#7DF9FF", size: 4 },
      { x: 86, y: 30, label: "", color: "#FFFFFF", size: 3 },
      { x: 78, y: 32, label: "", color: "#B57EDC", size: 3 },
      { x: 70, y: 27, label: "", color: "#D8B4FE", size: 3 },
    ],
    lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]],
  },
  {
    name: "YES System",
    color: "#FFD700",
    stars: [
      { x: 18, y: 72, label: "", color: "#FFD700", size: 5 },
      { x: 10, y: 65, label: "", color: "#D8B4FE", size: 3 },
      { x: 14, y: 80, label: "", color: "#7DF9FF", size: 3 },
      { x: 25, y: 78, label: "", color: "#FFFFFF", size: 3 },
      { x: 22, y: 65, label: "", color: "#B57EDC", size: 3 },
    ],
    lines: [[0,1],[0,2],[0,3],[0,4]],
  },
  {
    name: "Safe Harbor",
    color: "#7DF9FF",
    stars: [
      { x: 76, y: 72, label: "", color: "#D8B4FE", size: 4 },
      { x: 84, y: 67, label: "", color: "#FFFFFF", size: 3 },
      { x: 90, y: 75, label: "", color: "#7DF9FF", size: 3 },
      { x: 85, y: 82, label: "", color: "#FFD700", size: 3 },
      { x: 77, y: 80, label: "", color: "#B57EDC", size: 3 },
    ],
    lines: [[0,1],[1,2],[2,3],[3,4],[4,0]],
  },
];

// Lines from each constellation centroid toward center Martha star (50, 50)
const CONVERGE_LINES = [
  { from: [19, 23], to: [49, 48] },
  { from: [80, 23], to: [51, 48] },
  { from: [18, 74], to: [49, 52] },
  { from: [84, 75], to: [51, 52] },
];

export default function PolarisMartha() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 2000),
      setTimeout(() => setPhase(3), 3500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
      style={{
        background:
          "radial-gradient(ellipse at 50% 50%, #0d0820 0%, #050510 65%)",
      }}
    >
      <StarField count={240} />
      {/* Floating emotional particles */}
{Array.from({ length: 18 }).map((_, i) => (
  <motion.div
    key={i}
    initial={{
      opacity: 0,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }}
    animate={{
      opacity: [0, 0.6, 0],
      y: ["0%", "-120%"],
      x: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
    }}
    transition={{
      duration: 8 + Math.random() * 6,
      repeat: Infinity,
      delay: Math.random() * 5,
    }}
    style={{
      position: "absolute",
      width: 4,
      height: 4,
      borderRadius: "50%",
      background: "#D8B4FE",
      filter: "blur(1px)",
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      opacity: 0.4,
    }}
  />
))}

      {/* Deep nebula glow building up */}
      <motion.div
        animate={{ opacity: phase >= 2 ? 1 : 0 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 pointer-events-none"
        hover:scale-110
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(106,13,173,0.22) 0%, rgba(138,43,226,0.1) 50%, transparent 80%)",
        }}
      />

      {/* Mini constellations */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <filter id="star-glow">
            <feGaussianBlur stdDeviation="0.4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <style>{`
          @keyframes drawConverge { to { stroke-dashoffset: 0; } }
          @keyframes fadeIn { to { opacity: 1; } }
        `}</style>

        {/* Constellation lines */}
        {phase >= 1 && CONSTELLATIONS.map((con, ci) =>
          con.lines.map(([a, b], li) => {
            const sa = con.stars[a], sb = con.stars[b];
            const len = Math.sqrt(Math.pow(sb.x - sa.x, 2) + Math.pow(sb.y - sa.y, 2));
            return (
              <line
                key={`${ci}-${li}`}
                x1={sa.x} y1={sa.y} x2={sb.x} y2={sb.y}
                stroke={con.color}
                strokeWidth="0.15"
                strokeOpacity="0.45"
                filter="url(#star-glow)"
                strokeDasharray={len}
                strokeDashoffset={len}
                style={{ animation: `drawConverge 1.2s ${ci * 0.3 + li * 0.1}s ease-out forwards` }}
              />
            );
          })
        )}

        {/* Constellation stars */}
        {phase >= 1 && CONSTELLATIONS.map((con, ci) =>
          con.stars.map((star, si) => (
            <circle
              key={`s${ci}-${si}`}
              cx={star.x} cy={star.y} r={star.size * 0.08}
              fill={star.color}
              filter="url(#star-glow)"
              style={{
                opacity: 0,
                animation: `fadeIn 0.6s ${ci * 0.3 + si * 0.06 + 0.3}s ease-out forwards`,
              }}
            />
          ))
        )}

        {/* Convergence light beams */}
        {phase >= 2 && CONVERGE_LINES.map((seg, i) => {
          const len = Math.sqrt(
            Math.pow(seg.to[0] - seg.from[0], 2) + Math.pow(seg.to[1] - seg.from[1], 2)
          );
          return (
            <line
              key={`cv${i}`}
              x1={seg.from[0]} y1={seg.from[1]}
              x2={seg.to[0]} y2={seg.to[1]}
              stroke="rgba(216,180,254,0.5)"
              strokeWidth="0.12"
              filter="url(#star-glow)"
              strokeDasharray={len}
              strokeDashoffset={len}
              style={{ animation: `drawConverge 2s ${i * 0.25}s ease-out forwards` }}
            />
          );
        })}
      </svg>

      {/* Central MARTHA star */}
      <div className="relative z-30 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={phase >= 1 ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            animate={phase >= 1 ? {
              boxShadow: [
                "0 0 40px rgba(216,180,254,0.5), 0 0 100px rgba(138,43,226,0.3), 0 0 200px rgba(106,13,173,0.15)",
                "0 0 70px rgba(216,180,254,0.8), 0 0 160px rgba(138,43,226,0.5), 0 0 320px rgba(106,13,173,0.25)",
                "0 0 40px rgba(216,180,254,0.5), 0 0 100px rgba(138,43,226,0.3), 0 0 200px rgba(106,13,173,0.15)",
              ],
            } : {}}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-full flex items-center justify-center"
            style={{
              width: 90,
              height: 90,
              background:
                "radial-gradient(circle at 38% 35%, #FFFFFF 0%, #F0E8FF 20%, #D8B4FE 55%, #8A2BE2 85%)",
            }}
          >
            <span
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "13px",
                fontWeight: 700,
                color: "#0B0B1F",
                letterSpacing: "0.15em",
              }}
            >
              MARTHA
            </span>
          </motion.div>
        </motion.div>

        {/* Constellation names label ring */}
        {phase >= 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute"
            style={{ width: 320, height: 320, top: -115, left: -115 }}
          >
            {["First Light", "Purple Nebula", "YES System", "Binary Stars", "Safe Harbor", "Future Dreams"].map((name, i) => {
              const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
              const r = 145;
              return (
                <span
                  key={i}
                  className="absolute"
                  style={{
                    left: 160 + Math.cos(angle) * r,
                    top: 160 + Math.sin(angle) * r,
                    transform: "translate(-50%, -50%)",
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "7px",
                    letterSpacing: "0.12em",
                    color: "rgba(216,180,254,0.4)",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  {name}
                </span>
              );
            })}
          </motion.div>
        )}
      </div>

      {/* Final text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={phase >= 3 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 text-center px-6"
      >
        <p
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(0.95rem, 2vw, 1.2rem)",
            color: "rgba(240, 234, 255, 0.85)",
            letterSpacing: "0.06em",
            lineHeight: 1.6,
            textShadow: "0 0 30px rgba(181,126,220,0.3)",
          }}
        >
          Every constellation in this atlas eventually pointed here.
        </p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={phase >= 3 ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="mt-3"
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "13px",
            color: "rgba(216,180,254,0.45)",
            fontWeight: 300,
            fontStyle: "italic",
          }}
        >
          End of the Martha Constellation Atlas — coordinates: wherever she is
        </motion.p>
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
          style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "#D8B4FE" }}
        >
          Constellation VII · Final Cartography
        </p>
        <h2
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            color: "#F0EAFF",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textShadow: "0 0 40px rgba(216,180,254,0.4)",
          }}
        >
          Polaris Martha
        </h2>
      </motion.div>
      {/* Hidden soft message reveal */}
<motion.div
  initial={{ opacity: 0 }}
  animate={phase >= 2 ? { opacity: 1 } : {}}
  transition={{ delay: 2.5, duration: 2 }}
  style={{
    position: "absolute",
    bottom: "60px",
    left: "50%",
    transform: "translateX(-50%)",
    fontFamily: "'Raleway', sans-serif",
    fontSize: "12px",
    color: "rgba(216,180,254,0.35)",
    textAlign: "center",
    letterSpacing: "0.12em",
  }}
>
  if you’re reading this…  
  the universe already made its decision ✨
</motion.div>

      <NavBar />
    </div>
  );
}
