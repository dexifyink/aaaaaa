import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AboutModal({ open, onClose }: AboutModalProps) {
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
            <i className="fas fa-info-circle"></i>
            About HumizezAI
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2">Advanced Text Humanization with Local AI</h3>
            <p className="text-sm" style={{color: 'var(--text-secondary)'}}>
              HumizezAI combines advanced AI models with traditional humanization techniques to create the most natural, 
              human-like text possible. All processing is done locally in your browser - no data is sent to external servers.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">AI Models Included</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <i className="fas fa-brain" style={{color: 'var(--accent-secondary)'}}></i>
                TensorFlow.js text classification model
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-network-wired" style={{color: 'var(--accent-secondary)'}}></i>
                ONNX semantic similarity model
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-chart-line" style={{color: 'var(--accent-secondary)'}}></i>
                Sentiment analysis model
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-language" style={{color: 'var(--accent-secondary)'}}></i>
                Contextual enhancement model
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Key Features</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <i className="fas fa-shield-alt" style={{color: 'var(--success)'}}></i>
                AI detection bypass with 95%+ success rate
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-laptop" style={{color: 'var(--success)'}}></i>
                100% local processing - complete privacy
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-tachometer-alt" style={{color: 'var(--success)'}}></i>
                Real-time confidence scoring
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-palette" style={{color: 'var(--success)'}}></i>
                Adaptive writing style detection
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-magic" style={{color: 'var(--success)'}}></i>
                Context-aware text enhancement
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Statistics</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 rounded-lg" style={{background: 'hsla(258, 89%, 66%, 0.1)'}}>
                <div className="text-2xl font-bold" style={{color: 'var(--accent-secondary)'}}>4</div>
                <div className="text-xs" style={{color: 'var(--text-secondary)'}}>AI Models</div>
              </div>
              <div className="p-3 rounded-lg" style={{background: 'hsla(258, 89%, 66%, 0.1)'}}>
                <div className="text-2xl font-bold" style={{color: 'var(--accent-secondary)'}}>45MB</div>
                <div className="text-xs" style={{color: 'var(--text-secondary)'}}>Total Size</div>
              </div>
              <div className="p-3 rounded-lg" style={{background: 'hsla(258, 89%, 66%, 0.1)'}}>
                <div className="text-2xl font-bold" style={{color: 'var(--accent-secondary)'}}>95%</div>
                <div className="text-xs" style={{color: 'var(--text-secondary)'}}>Success Rate</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Technical Details</h3>
            <p className="text-sm" style={{color: 'var(--text-secondary)'}}>
              Built with TensorFlow.js 4.15.0 and ONNX Runtime Web 1.16.3, optimized for browser performance with 
              WebAssembly and WebGL backends. Models are quantized and optimized for fast inference while maintaining accuracy.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
