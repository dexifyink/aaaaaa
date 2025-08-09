import { useState, useEffect } from "react";
import { useAI } from "@/hooks/useAI";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ControlsPanelProps {
  onSettingsChange?: (settings: any) => void;
}

export default function ControlsPanel({ onSettingsChange }: ControlsPanelProps) {
  const { isReady, modelStatus, loadingProgress, error } = useAI();
  const [tier, setTier] = useState(3);
  const [style, setStyle] = useState('auto');
  const [aiFeatures, setAiFeatures] = useState({
    aiDetectionBypass: true,
    semanticAnalysis: true,
    sentimentOptimization: true,
    contextualEnhancement: true
  });

  useEffect(() => {
    onSettingsChange?.({
      tier,
      style,
      ...aiFeatures
    });
  }, [tier, style, aiFeatures, onSettingsChange]);

  const tiers = [
    { value: 1, label: 'Light', description: 'Minimal changes' },
    { value: 3, label: 'Moderate', description: 'Balanced approach' },
    { value: 5, label: 'Strong', description: 'Noticeable changes' },
    { value: 7, label: 'Aggressive', description: 'Significant transformation' },
    { value: 10, label: 'Maximum', description: 'Complete overhaul' }
  ];

  const styles = [
    { value: 'auto', label: 'Auto-Detect', description: 'AI determines best style' },
    { value: 'casual', label: 'Casual', description: 'Informal and conversational' },
    { value: 'formal', label: 'Formal', description: 'Professional and structured' },
    { value: 'creative', label: 'Creative', description: 'Expressive and imaginative' }
  ];

  const getModelProgress = (modelName: string): number => {
    const key = modelName.toLowerCase().replace(/\s+/g, '');
    return loadingProgress[key] || 0;
  };

  const getModelStatusDot = (modelName: string, modelType: 'tensorflow' | 'onnx') => {
    if (error) return 'error';
    
    const progress = getModelProgress(modelName);
    if (progress === 100 && modelStatus[modelType]) return '';
    if (progress > 0) return 'loading';
    return 'loading';
  };

  return (
    <div 
      className="rounded-xl p-5 border h-fit"
      style={{
        background: 'var(--bg-card)',
        borderColor: 'var(--border-color)',
        boxShadow: '0 10px 40px var(--shadow-color)'
      }}
    >
      {/* AI Model Status */}
      <div className="mb-5 pb-4 border-b" style={{borderColor: 'var(--border-color)'}}>
        <div className="text-sm font-semibold mb-3" style={{color: 'var(--text-primary)'}}>
          AI Model Status
        </div>
        <div className="space-y-2">
          <div className="ai-status">
            <div className={`ai-status-dot ${getModelStatusDot('Text Classifier', 'tensorflow')}`}></div>
            <div className="flex-1">
              <span>TensorFlow.js: {modelStatus.tensorflow ? 'Ready' : 'Loading...'}</span>
              {!modelStatus.tensorflow && (
                <div className="text-xs mt-1" style={{color: 'var(--text-secondary)'}}>
                  Progress: {getModelProgress('Text Classifier')}%
                </div>
              )}
            </div>
          </div>
          <div className="ai-status">
            <div className={`ai-status-dot ${getModelStatusDot('ONNX Models', 'onnx')}`}></div>
            <div className="flex-1">
              <span>ONNX Runtime: {modelStatus.onnx ? 'Ready' : 'Loading...'}</span>
              {!modelStatus.onnx && (
                <div className="text-xs mt-1" style={{color: 'var(--text-secondary)'}}>
                  Semantic: {getModelProgress('Semantic Analyzer')}%, 
                  Sentiment: {getModelProgress('Sentiment Analyzer')}%
                </div>
              )}
            </div>
          </div>
        </div>
        
        {error && (
          <div className="mt-2 text-xs p-2 rounded" style={{background: 'hsla(0, 84%, 60%, 0.1)', color: 'var(--error)'}}>
            {error}
          </div>
        )}
        
        {isReady && (
          <Badge 
            className="mt-2 text-xs"
            style={{background: 'hsla(142, 71%, 45%, 0.2)', color: 'var(--success)'}}
          >
            All AI models ready
          </Badge>
        )}
      </div>

      {/* Humanization Strength */}
      <div className="mb-5 pb-4 border-b" style={{borderColor: 'var(--border-color)'}}>
        <div className="text-sm font-semibold mb-3" style={{color: 'var(--text-primary)'}}>
          Humanization Strength
        </div>
        <div className="grid grid-cols-2 gap-2">
          {tiers.map(({ value, label, description }) => (
            <button
              key={value}
              onClick={() => setTier(value)}
              className={`tier-btn ${tier === value ? 'active' : ''} text-left p-2 h-auto`}
              title={description}
            >
              <div className="font-medium text-xs">{label}</div>
              <div className="text-xs opacity-75">{description}</div>
            </button>
          ))}
        </div>
        <div className="ai-status mt-3">
          <div className={`ai-status-dot ${isReady ? '' : 'loading'}`}></div>
          <span>AI-Enhanced Processing (Tier {tier})</span>
        </div>
      </div>

      {/* Writing Style */}
      <div className="mb-5 pb-4 border-b" style={{borderColor: 'var(--border-color)'}}>
        <div className="text-sm font-semibold mb-3" style={{color: 'var(--text-primary)'}}>
          Writing Style
        </div>
        <div className="grid grid-cols-2 gap-2">
          {styles.map(({ value, label, description }) => (
            <button
              key={value}
              onClick={() => setStyle(value)}
              className={`tier-btn ${style === value ? 'active' : ''} text-left p-2 h-auto`}
              title={description}
            >
              <div className="font-medium text-xs">{label}</div>
              <div className="text-xs opacity-75">{description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* AI Features */}
      <div className="mb-5 pb-4 border-b" style={{borderColor: 'var(--border-color)'}}>
        <div className="text-sm font-semibold mb-3" style={{color: 'var(--text-primary)'}}>
          AI Features
        </div>
        <div className="space-y-3">
          {Object.entries(aiFeatures).map(([key, value]) => {
            const featureLabels: Record<string, {label: string, description: string}> = {
              aiDetectionBypass: {
                label: 'AI Detection Bypass',
                description: 'Reduces detectability by AI detection tools'
              },
              semanticAnalysis: {
                label: 'Semantic Analysis',
                description: 'Improves text coherence and flow'
              },
              sentimentOptimization: {
                label: 'Sentiment Optimization',
                description: 'Balances emotional tone'
              },
              contextualEnhancement: {
                label: 'Contextual Enhancement',
                description: 'Adds topic-specific improvements'
              }
            };
            
            const featureInfo = featureLabels[key];
            
            return (
              <label key={key} className="flex items-start gap-3 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => setAiFeatures(prev => ({
                    ...prev,
                    [key]: e.target.checked
                  }))}
                  style={{accentColor: 'var(--accent-primary)'}}
                  className="mt-0.5"
                />
                <div className="flex-1">
                  <div style={{color: 'var(--text-primary)'}}>{featureInfo.label}</div>
                  <div className="text-xs opacity-75" style={{color: 'var(--text-secondary)'}}>
                    {featureInfo.description}
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Model Information */}
      <div className="text-xs" style={{color: 'var(--text-secondary)'}}>
        <div className="mb-2 font-medium">Local AI Models:</div>
        <div>• Text Classifier (2.8MB)</div>
        <div>• Semantic Analyzer (8.2MB)</div>
        <div>• Sentiment Analyzer (4.1MB)</div>
        <div>• Contextual Enhancer (4.8MB)</div>
        <div className="mt-2 font-medium">Total Size: ~20MB</div>
        <div className="mt-1 opacity-75">Models cached locally for privacy</div>
      </div>
    </div>
  );
}
