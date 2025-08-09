import { useEffect, useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { useAI } from "@/hooks/useAI";
import TextHumanizer from "@/components/TextHumanizer";
import ControlsPanel from "@/components/ControlsPanel";
import SettingsModal from "@/components/modals/SettingsModal";
import AboutModal from "@/components/modals/AboutModal";
import PresetsModal from "@/components/modals/PresetsModal";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const { isLoading: aiLoading } = useAI();
  const [showSettings, setShowSettings] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showPresets, setShowPresets] = useState(false);

  useEffect(() => {
    createStarBackground();
    setupMouseGlow();
  }, []);

  const createStarBackground = () => {
    const starBackground = document.getElementById('starBackground');
    if (!starBackground) return;
    
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const starCount = Math.floor((windowWidth * windowHeight) / 10000);
    
    starBackground.innerHTML = '';
    
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      
      const x = Math.random() * windowWidth;
      const y = Math.random() * windowHeight;
      const size = Math.random() * 2 + 1;
      const duration = Math.random() * 5 + 3;
      const delay = Math.random() * 5;
      const brightness = Math.random() * 0.7 + 0.3;
      
      star.style.cssText = `
        left: ${x}px;
        top: ${y}px;
        width: ${size}px;
        height: ${size}px;
        --duration: ${duration}s;
        --delay: ${delay}s;
        --brightness: ${brightness};
      `;
      
      starBackground.appendChild(star);
    }
  };

  const setupMouseGlow = () => {
    const mouseGlow = document.getElementById('mouseGlow');
    if (!mouseGlow) return;
    
    document.addEventListener('mousemove', (e) => {
      mouseGlow.style.left = e.clientX + 'px';
      mouseGlow.style.top = e.clientY + 'px';
    });
  };

  return (
    <div className="relative min-h-screen">
      {/* Star Background */}
      <div id="starBackground" className="star-background"></div>
      
      {/* Mouse Glow Effect */}
      <div id="mouseGlow" className="mouse-glow"></div>

      <div className="container relative z-10 flex-1 w-full max-w-6xl mx-auto p-5">
        {/* Header */}
        <div className="flex justify-between items-center mb-5 pb-3 border-b-2" style={{borderColor: 'var(--border-color)'}}>
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
              <div className="logo-icon">
                <i className="fas fa-brain"></i>
              </div>
              <span className="logo-text">HumizezAI</span>
            </div>
            <div className="text-sm mt-1" style={{color: 'var(--text-secondary)'}}>
              Advanced Text Humanization with Local AI Models
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg border flex items-center justify-center transition-all hover:scale-105"
              style={{
                background: 'hsla(258, 89%, 66%, 0.1)',
                color: 'var(--accent-secondary)',
                borderColor: 'var(--border-color)'
              }}
              title="Toggle Theme"
            >
              <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="w-9 h-9 rounded-lg border flex items-center justify-center transition-all hover:scale-105"
              style={{
                background: 'hsla(258, 89%, 66%, 0.1)',
                color: 'var(--accent-secondary)',
                borderColor: 'var(--border-color)'
              }}
              title="Settings"
            >
              <i className="fas fa-cog"></i>
            </button>
            <button
              onClick={() => setShowPresets(true)}
              className="w-9 h-9 rounded-lg border flex items-center justify-center transition-all hover:scale-105"
              style={{
                background: 'hsla(258, 89%, 66%, 0.1)',
                color: 'var(--accent-secondary)',
                borderColor: 'var(--border-color)'
              }}
              title="Presets"
            >
              <i className="fas fa-save"></i>
            </button>
            <button
              onClick={() => setShowAbout(true)}
              className="px-4 py-2 rounded-lg border flex items-center gap-2 transition-all hover:scale-105 text-sm font-semibold"
              style={{
                background: 'hsla(258, 89%, 66%, 0.1)',
                color: 'var(--accent-secondary)',
                borderColor: 'var(--border-color)'
              }}
            >
              <i className="fas fa-info-circle"></i>
              About
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5 mb-5">
          <TextHumanizer />
          <ControlsPanel />
        </div>
      </div>

      {/* Modals */}
      <SettingsModal open={showSettings} onClose={() => setShowSettings(false)} />
      <AboutModal open={showAbout} onClose={() => setShowAbout(false)} />
      <PresetsModal open={showPresets} onClose={() => setShowPresets(false)} />
    </div>
  );
}
