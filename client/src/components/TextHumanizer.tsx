import { useState, useEffect } from "react";
import { useAI } from "@/hooks/useAI";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, CheckCircle, AlertTriangle } from "lucide-react";

export default function TextHumanizer() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [analysis, setAnalysis] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentSettings, setCurrentSettings] = useState({
    tier: 3,
    style: 'auto',
    aiDetectionBypass: true,
    semanticAnalysis: true,
    sentimentOptimization: true,
    contextualEnhancement: true
  });
  
  const { analyzeText, humanizeText, isReady, error } = useAI();

  useEffect(() => {
    if (inputText.length > 50 && isReady) {
      const timer = setTimeout(() => {
        handleAnalyze();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [inputText, isReady]);

  const handleAnalyze = async () => {
    if (!inputText.trim() || !isReady) return;
    
    try {
      const result = await analyzeText(inputText);
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis failed:', error);
      setAnalysis({
        aiDetectionConfidence: 0,
        sentiment: 'neutral',
        complexity: 'medium',
        style: 'casual',
        error: 'Analysis failed'
      });
    }
  };

  const handleHumanize = async () => {
    if (!inputText.trim() || !isReady) {
      alert('Please enter some text to humanize and ensure AI models are loaded.');
      return;
    }

    setIsProcessing(true);
    
    try {
      const result = await humanizeText(inputText, currentSettings);
      setOutputText(result);
      
      // Analyze the result
      const resultAnalysis = await analyzeText(result);
      setAnalysis(resultAnalysis);
    } catch (error) {
      console.error('Humanization failed:', error);
      alert(`Humanization failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    setInputText("");
    setOutputText("");
    setAnalysis(null);
  };

  const handleCopyOutput = async () => {
    if (!outputText) return;
    
    try {
      await navigator.clipboard.writeText(outputText);
      // Brief visual feedback that copy succeeded
      const copyButton = document.querySelector('[onClick="handleCopyOutput"]') as HTMLElement;
      if (copyButton) {
        const originalText = copyButton.textContent;
        copyButton.innerHTML = '<i class="fas fa-check mr-1"></i>Copied!';
        setTimeout(() => {
          if (copyButton.textContent === 'Copied!') {
            copyButton.innerHTML = '<i class="fas fa-copy mr-1"></i>Copy';
          }
        }, 2000);
      }
    } catch (err) {
      console.error('Failed to copy text:', err);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = outputText;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence > 70) return 'linear-gradient(135deg, #ef4444, #f87171)';
    if (confidence > 40) return 'linear-gradient(135deg, #f59e0b, #fbbf24)';
    return 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))';
  };

  const getConfidenceIcon = (confidence: number) => {
    if (confidence > 70) return <AlertCircle className="h-4 w-4 text-red-500" />;
    if (confidence > 40) return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
    return <CheckCircle className="h-4 w-4 text-green-500" />;
  };

  return (
    <div 
      className="rounded-xl p-5 border relative"
      style={{
        background: 'var(--bg-card)',
        borderColor: 'var(--border-color)',
        boxShadow: '0 10px 40px var(--shadow-color)'
      }}
    >
      {/* Processing Overlay */}
      {isProcessing && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center rounded-xl z-10 backdrop-blur-sm">
          <div className="text-center" style={{color: 'var(--text-primary)'}}>
            <div className="loading-spinner"></div>
            <div className="mt-2 font-medium">AI Processing...</div>
            <div className="text-sm opacity-75">Using local AI models for humanization</div>
          </div>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <Alert className="mb-4" style={{ borderColor: 'var(--error)', background: 'hsla(0, 84%, 60%, 0.1)' }}>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription style={{ color: 'var(--error)' }}>
            AI Model Error: {error}
          </AlertDescription>
        </Alert>
      )}

      {/* Input Section */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2" style={{color: 'var(--text-primary)'}}>
          Input Text
        </label>
        <Textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Paste your AI-generated text here for humanization..."
          className="min-h-[200px] text-base"
          style={{
            background: 'var(--bg-input)',
            borderColor: 'var(--border-color)',
            color: 'var(--text-primary)'
          }}
        />
        
        {/* AI Analysis Display */}
        {analysis && (
          <div className="mt-3">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                {getConfidenceIcon(analysis.aiDetectionConfidence)}
                <span className="text-xs font-medium" style={{color: 'var(--text-secondary)'}}>
                  AI Detection Confidence
                </span>
              </div>
              <span className="text-xs font-bold" style={{color: 'var(--accent-secondary)'}}>
                {Math.round(analysis.aiDetectionConfidence)}%
              </span>
            </div>
            <div className="confidence-meter">
              <div 
                className="confidence-fill" 
                style={{
                  width: `${analysis.aiDetectionConfidence}%`,
                  background: getConfidenceColor(analysis.aiDetectionConfidence)
                }}
              />
            </div>
            
            {/* Additional Analysis Info */}
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
              <div style={{color: 'var(--text-secondary)'}}>
                Sentiment: <span style={{color: 'var(--text-primary)'}}>{analysis.sentiment}</span>
              </div>
              <div style={{color: 'var(--text-secondary)'}}>
                Style: <span style={{color: 'var(--text-primary)'}}>{analysis.style}</span>
              </div>
              <div style={{color: 'var(--text-secondary)'}}>
                Complexity: <span style={{color: 'var(--text-primary)'}}>{analysis.complexity}</span>
              </div>
              <div style={{color: 'var(--text-secondary)'}}>
                Topic: <span style={{color: 'var(--text-primary)'}}>{analysis.topicCategory}</span>
              </div>
            </div>
            
            {/* Suggestions */}
            {analysis.suggestions && analysis.suggestions.length > 0 && (
              <div className="mt-3">
                <div className="text-xs font-medium mb-1" style={{color: 'var(--text-primary)'}}>
                  AI Suggestions:
                </div>
                {analysis.suggestions.map((suggestion: string, index: number) => (
                  <div key={index} className="text-xs px-2 py-1 rounded mb-1" 
                       style={{background: 'hsla(258, 89%, 66%, 0.1)', color: 'var(--text-secondary)'}}>
                    • {suggestion}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Output Section */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold" style={{color: 'var(--text-primary)'}}>
            Humanized Output
          </label>
          {outputText && (
            <Button
              onClick={handleCopyOutput}
              variant="outline"
              size="sm"
              className="text-xs"
              style={{
                background: 'hsla(258, 89%, 66%, 0.1)',
                borderColor: 'hsla(258, 89%, 66%, 0.3)',
                color: 'var(--accent-secondary)'
              }}
            >
              <i className="fas fa-copy mr-1"></i>
              Copy
            </Button>
          )}
        </div>
        <Textarea
          value={outputText}
          readOnly
          placeholder="Your humanized text will appear here..."
          className="min-h-[200px] text-base"
          style={{
            background: 'var(--bg-input)',
            borderColor: 'var(--border-color)',
            color: 'var(--text-primary)'
          }}
        />
        
        {/* Processing Indicator */}
        {isProcessing && (
          <div className="flex items-center gap-2 mt-2 text-xs" style={{color: 'var(--text-secondary)'}}>
            <div className="spinner"></div>
            <span>Processing with local AI models...</span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          onClick={handleHumanize}
          disabled={!inputText.trim() || !isReady || isProcessing}
          className="flex-1"
          style={{
            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
            boxShadow: '0 4px 20px hsla(258, 89%, 66%, 0.3)'
          }}
        >
          <i className="fas fa-magic mr-2"></i>
          {isReady ? 'Humanize with AI' : 'Loading AI Models...'}
        </Button>
        
        <Button
          onClick={handleAnalyze}
          disabled={!inputText.trim() || !isReady}
          variant="outline"
          className="flex-1"
          style={{
            background: 'hsla(258, 89%, 66%, 0.2)',
            borderColor: 'hsla(258, 89%, 66%, 0.5)',
            color: 'var(--accent-secondary)'
          }}
        >
          <i className="fas fa-search mr-2"></i>
          AI Analysis Only
        </Button>
        
        <Button
          onClick={handleClear}
          variant="outline"
          style={{
            background: 'hsla(258, 89%, 66%, 0.2)',
            borderColor: 'hsla(258, 89%, 66%, 0.5)',
            color: 'var(--accent-secondary)'
          }}
        >
          <i className="fas fa-trash mr-2"></i>
          Clear All
        </Button>
      </div>

      {/* Status Info */}
      {!isReady && (
        <div className="mt-3 text-center">
          <div className="text-xs" style={{color: 'var(--text-secondary)'}}>
            AI models are loading... This may take a moment on first visit.
          </div>
        </div>
      )}
    </div>
  );
}
