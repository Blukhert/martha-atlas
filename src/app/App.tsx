import { BrowserRouter, Routes, Route } from "react-router";
import { useEffect } from "react";

import Landing from "./pages/Landing";
import FirstLight from "./pages/FirstLight";
import PurpleNebula from "./pages/PurpleNebula";
import YesSystem from "./pages/YesSystem";
import BinaryStars from "./pages/BinaryStars";
import SafeHarbor from "./pages/SafeHarbor";
import FutureDreams from "./pages/FutureDreams";
import PolarisMartha from "./pages/PolarisMartha";

export default function App() {

  useEffect(() => {
    const audio = new Audio("/music/martha-atlas.mp3");
    audio.loop = true;
    audio.volume = 0.3;

    const startMusic = () => {
      audio.play().catch(() => {});
      window.removeEventListener("click", startMusic);
    };

    window.addEventListener("click", startMusic);

    return () => {
      window.removeEventListener("click", startMusic);
    };
  }, []);

  return (
    <BrowserRouter>
      <div
        className="w-screen h-screen overflow-hidden relative"
        style={{
          fontFamily: "'Raleway', sans-serif",
          background:
            "radial-gradient(circle at center, #0B0B1F 0%, #050510 70%, #000 100%)",
        }}
      >
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/first-light" element={<FirstLight />} />
          <Route path="/purple-nebula" element={<PurpleNebula />} />
          <Route path="/yes-system" element={<YesSystem />} />
          <Route path="/binary-stars" element={<BinaryStars />} />
          <Route path="/safe-harbor" element={<SafeHarbor />} />
          <Route path="/future-dreams" element={<FutureDreams />} />
          <Route path="/polaris-martha" element={<PolarisMartha />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}