import { useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";

const PAGES = [
  { path: "/", label: "The Atlas" },
  { path: "/first-light", label: "First Light" },
  { path: "/purple-nebula", label: "Purple Nebula" },
  { path: "/yes-system", label: "The YES System" },
  { path: "/binary-stars", label: "Binary Stars" },
  { path: "/safe-harbor", label: "Safe Harbor" },
  { path: "/future-dreams", label: "Future Dreams" },
  { path: "/polaris-martha", label: "Polaris Martha" },
];

export function NavBar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const idx = PAGES.findIndex((p) => p.path === pathname);
  if (idx <= 0) return null;

  const prev = idx > 0 ? PAGES[idx - 1] : null;
  const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;

  return (
    <motion.nav
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-5"
      style={{
        background: "rgba(5, 5, 20, 0.82)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(181,126,220,0.22)",
        borderRadius: "50px",
        padding: "10px 22px",
        boxShadow: "0 4px 32px rgba(106,13,173,0.15)",
      }}
    >
      <button
        onClick={() => prev && navigate(prev.path)}
        disabled={!prev}
        className="transition-all"
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "10px",
          letterSpacing: "0.1em",
          color: prev ? "rgba(216,180,254,0.8)" : "rgba(216,180,254,0.2)",
          cursor: prev ? "pointer" : "default",
        }}
      >
        ← PREV
      </button>

      {/* Dot indicators */}
      <div className="flex items-center gap-1.5">
        {PAGES.slice(1).map((page, i) => {
          const isActive = page.path === pathname;
          return (
            <button
              key={page.path}
              onClick={() => navigate(page.path)}
              style={{
                width: isActive ? 18 : 5,
                height: 2,
                background: isActive ? "#D8B4FE" : "rgba(216,180,254,0.28)",
                borderRadius: "50px",
                transition: "all 0.35s ease",
                cursor: "pointer",
              }}
            />
          );
        })}
      </div>

      <span
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "9px",
          letterSpacing: "0.15em",
          color: "#D8B4FE",
          opacity: 0.7,
          minWidth: 100,
          textAlign: "center",
          textTransform: "uppercase",
        }}
      >
        {idx} / {PAGES.length - 1}
      </span>

      <button
        onClick={() => next && navigate(next.path)}
        disabled={!next}
        className="transition-all"
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "10px",
          letterSpacing: "0.1em",
          color: next ? "rgba(216,180,254,0.8)" : "rgba(216,180,254,0.2)",
          cursor: next ? "pointer" : "default",
        }}
      >
        NEXT →
      </button>
    </motion.nav>
  );
}
