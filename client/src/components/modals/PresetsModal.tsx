import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";

interface PresetsModalProps {
  open: boolean;
  onClose: () => void;
}

interface Preset {
  id: string;
  name: string;
  settings: any;
  createdAt: Date;
}

export default function PresetsModal({ open, onClose }: PresetsModalProps) {
  const [presetName, setPresetName] = useState("");
  const [presets, setPresets] = useState<Preset[]>([]);

  useEffect(() => {
    loadPresets();
  }, []);

  const loadPresets = () => {
    try {
      const savedPresets = localStorage.getItem('humizezAI_presets');
      if (savedPresets) {
        setPresets(JSON.parse(savedPresets));
      } else {
        // Add default presets
        const defaultPresets = [
          {
            id: 'academic',
            name: 'Academic Writing',
            settings: { tier: 5, style: 'formal', aiDetectionBypass: true },
            createdAt: new Date()
          },
          {
            id: 'blog',
            name: 'Casual Blog Post',
            settings: { tier: 3, style: 'casual', aiDetectionBypass: true },
            createdAt: new Date()
          },
          {
            id: 'creative',
            name: 'Creative Writing',
            settings: { tier: 7, style: 'creative', aiDetectionBypass: true },
            createdAt: new Date()
          }
        ];
        setPresets(defaultPresets);
        localStorage.setItem('humizezAI_presets', JSON.stringify(defaultPresets));
      }
    } catch (error) {
      console.error('Failed to load presets:', error);
    }
  };

  const savePreset = () => {
    if (!presetName.trim()) {
      alert('Please enter a preset name');
      return;
    }

    const newPreset: Preset = {
      id: Date.now().toString(),
      name: presetName,
      settings: {
        tier: 3, // Get current settings from context/props
        style: 'auto',
        aiDetectionBypass: true,
        semanticAnalysis: true,
        sentimentOptimization: true,
        contextualEnhancement: true
      },
      createdAt: new Date()
    };

    const updatedPresets = [...presets, newPreset];
    setPresets(updatedPresets);
    localStorage.setItem('humizezAI_presets', JSON.stringify(updatedPresets));
    setPresetName("");
  };

  const loadPreset = (preset: Preset) => {
    // TODO: Apply preset settings to the application
    console.log('Loading preset:', preset);
    alert(`Loaded preset: ${preset.name}`);
  };

  const deletePreset = (presetId: string) => {
    const updatedPresets = presets.filter(p => p.id !== presetId);
    setPresets(updatedPresets);
    localStorage.setItem('humizezAI_presets', JSON.stringify(updatedPresets));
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
            <i className="fas fa-save"></i>
            Presets
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Save New Preset */}
          <div>
            <label className="block text-sm font-semibold mb-2">Preset Name</label>
            <div className="flex gap-2">
              <Input
                value={presetName}
                onChange={(e) => setPresetName(e.target.value)}
                placeholder="Enter preset name..."
                className="flex-1"
                style={{
                  background: 'var(--bg-input)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)'
                }}
              />
              <Button
                onClick={savePreset}
                style={{
                  background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))'
                }}
              >
                <i className="fas fa-save mr-2"></i>
                Save
              </Button>
            </div>
          </div>

          {/* Saved Presets */}
          <div>
            <h3 className="font-semibold mb-3">Saved Presets</h3>
            <div className="space-y-2">
              {presets.map((preset) => (
                <div
                  key={preset.id}
                  className="flex justify-between items-center p-3 rounded-lg"
                  style={{background: 'hsla(258, 89%, 66%, 0.1)'}}
                >
                  <div>
                    <div className="font-medium">{preset.name}</div>
                    <div className="text-xs" style={{color: 'var(--text-secondary)'}}>
                      Tier: {preset.settings.tier}, Style: {preset.settings.style}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => loadPreset(preset)}
                      className="tier-btn"
                    >
                      Load
                    </button>
                    <button
                      onClick={() => deletePreset(preset.id)}
                      className="tier-btn"
                      style={{background: 'var(--error)'}}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              
              {presets.length === 0 && (
                <div className="text-center py-8" style={{color: 'var(--text-secondary)'}}>
                  No presets saved yet. Create your first preset above.
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
