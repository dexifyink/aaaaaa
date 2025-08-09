import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useTheme } from "@/hooks/useTheme";
import { useState, useEffect } from "react";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SettingsModal({ open, onClose }: SettingsModalProps) {
  const { theme, setTheme } = useTheme();
  const [settings, setSettings] = useState({
    preferTensorFlow: true,
    preferONNX: true,
    enableWASM: true,
    enableGPU: true,
    cacheModels: true,
    preloadModels: true,
    animationToggle: true,
    saveHistoryToggle: true,
    analyticsToggle: false
  });

  useEffect(() => {
    // Load settings from localStorage
    const savedSettings = localStorage.getItem('humizezAISettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const updateSetting = (key: string, value: boolean) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    localStorage.setItem('humizezAISettings', JSON.stringify(newSettings));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-2xl max-h-[80vh] overflow-y-auto"
        style={{
          background: 'var(--bg-card)',
          borderColor: 'var(--border-color)',
          color: 'var(--text-primary)'
        }}
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2" style={{color: 'var(--accent-primary)'}}>
            <i className="fas fa-cog"></i>
            Settings
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Theme Settings */}
          <div>
            <h3 className="font-semibold mb-3" style={{color: 'var(--accent-primary)'}}>
              Theme
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => setTheme('dark')}
                className={`tier-btn ${theme === 'dark' ? 'active' : ''}`}
              >
                Dark
              </button>
              <button
                onClick={() => setTheme('light')}
                className={`tier-btn ${theme === 'light' ? 'active' : ''}`}
              >
                Light
              </button>
            </div>
          </div>

          {/* AI Model Settings */}
          <div>
            <h3 className="font-semibold mb-3" style={{color: 'var(--accent-primary)'}}>
              AI Model Preferences
            </h3>
            <div className="space-y-3">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.preferTensorFlow}
                  onChange={(e) => updateSetting('preferTensorFlow', e.target.checked)}
                  style={{accentColor: 'var(--accent-primary)'}}
                />
                <span>Prefer TensorFlow.js for text classification</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.preferONNX}
                  onChange={(e) => updateSetting('preferONNX', e.target.checked)}
                  style={{accentColor: 'var(--accent-primary)'}}
                />
                <span>Use ONNX for semantic analysis</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.enableWASM}
                  onChange={(e) => updateSetting('enableWASM', e.target.checked)}
                  style={{accentColor: 'var(--accent-primary)'}}
                />
                <span>Enable WebAssembly backend</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.enableGPU}
                  onChange={(e) => updateSetting('enableGPU', e.target.checked)}
                  style={{accentColor: 'var(--accent-primary)'}}
                />
                <span>Enable GPU acceleration (WebGL)</span>
              </label>
            </div>
          </div>

          {/* Performance Settings */}
          <div>
            <h3 className="font-semibold mb-3" style={{color: 'var(--accent-primary)'}}>
              Performance
            </h3>
            <div className="space-y-3">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.cacheModels}
                  onChange={(e) => updateSetting('cacheModels', e.target.checked)}
                  style={{accentColor: 'var(--accent-primary)'}}
                />
                <span>Cache AI models locally</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.preloadModels}
                  onChange={(e) => updateSetting('preloadModels', e.target.checked)}
                  style={{accentColor: 'var(--accent-primary)'}}
                />
                <span>Preload models on startup</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.animationToggle}
                  onChange={(e) => updateSetting('animationToggle', e.target.checked)}
                  style={{accentColor: 'var(--accent-primary)'}}
                />
                <span>Enable animations</span>
              </label>
            </div>
          </div>

          {/* Privacy Settings */}
          <div>
            <h3 className="font-semibold mb-3" style={{color: 'var(--accent-primary)'}}>
              Privacy
            </h3>
            <div className="space-y-3">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.saveHistoryToggle}
                  onChange={(e) => updateSetting('saveHistoryToggle', e.target.checked)}
                  style={{accentColor: 'var(--accent-primary)'}}
                />
                <span>Save processing history</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.analyticsToggle}
                  onChange={(e) => updateSetting('analyticsToggle', e.target.checked)}
                  style={{accentColor: 'var(--accent-primary)'}}
                />
                <span>Enable analytics</span>
              </label>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
