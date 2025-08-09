import { useEffect, useState } from "react";
import { useAI } from "@/hooks/useAI";

interface ModelLoadingStatus {
  name: string;
  type: 'tensorflow' | 'onnx';
  status: 'loading' | 'loaded' | 'error';
  progress: number;
  error?: string;
}

export default function AIModelManager() {
  const { isLoading, modelStatus, loadingProgress } = useAI();
  const [detailedStatus, setDetailedStatus] = useState<ModelLoadingStatus[]>([
    { name: 'Text Classifier', type: 'tensorflow', status: 'loading', progress: 0 },
    { name: 'Semantic Analyzer', type: 'onnx', status: 'loading', progress: 0 },
    { name: 'Sentiment Analyzer', type: 'onnx', status: 'loading', progress: 0 },
    { name: 'Contextual Enhancer', type: 'tensorflow', status: 'loading', progress: 0 }
  ]);

  useEffect(() => {
    // Update detailed status based on loading progress
    if (loadingProgress) {
      setDetailedStatus(prev => prev.map(model => ({
        ...model,
        progress: loadingProgress[model.name.toLowerCase().replace(' ', '')] || 0,
        status: loadingProgress[model.name.toLowerCase().replace(' ', '')] === 100 ? 'loaded' : 'loading'
      })));
    }
  }, [loadingProgress]);

  if (!isLoading && modelStatus.allReady) {
    return null; // Hide when all models are loaded
  }

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
      style={{ backdropFilter: 'blur(5px)' }}
    >
      <div 
        className="rounded-xl p-8 border max-w-md w-full mx-4"
        style={{
          background: 'var(--bg-card)',
          borderColor: 'var(--border-color)',
          boxShadow: '0 20px 60px var(--shadow-color)'
        }}
      >
        <div className="text-center mb-6">
          <div className="logo-icon mx-auto mb-3">
            <i className="fas fa-brain"></i>
          </div>
          <h2 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            Loading AI Models
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Initializing local AI models for text humanization...
          </p>
        </div>

        <div className="space-y-4">
          {detailedStatus.map((model, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                  {model.name}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {model.progress}%
                  </span>
                  <div className={`ai-status-dot ${model.status === 'loaded' ? '' : 'loading'}`}></div>
                </div>
              </div>
              
              <div className="confidence-meter">
                <div 
                  className="confidence-fill transition-all duration-300"
                  style={{ width: `${model.progress}%` }}
                />
              </div>
              
              {model.error && (
                <p className="text-xs" style={{ color: 'var(--error)' }}>
                  {model.error}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <div className="loading-spinner mx-auto"></div>
          <p className="text-xs mt-2" style={{ color: 'var(--text-secondary)' }}>
            Models are cached locally for faster future loads
          </p>
        </div>
      </div>
    </div>
  );
}
