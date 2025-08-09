import { ModelLoader, LoadingProgress } from './modelLoader';

declare global {
  var tf: any;
  var ort: any;
}

export interface AIModel {
  name: string;
  type: 'tensorflow' | 'onnx';
  path: string;
  loaded: boolean;
  model?: any;
  config?: any;
}

export interface ModelStatus {
  tensorflow: boolean;
  onnx: boolean;
  allReady: boolean;
}

export interface AnalysisResult {
  aiDetectionConfidence: number;
  sentiment: 'positive' | 'negative' | 'neutral';
  complexity: 'simple' | 'medium' | 'high';
  style: 'formal' | 'casual' | 'creative';
  topicCategory: string;
  readabilityScore: number;
  suggestions?: string[];
}

export class RealAIModelManager {
  private models: Map<string, AIModel> = new Map();
  private isInitialized = false;
  private isInitializing = false;
  private modelLoader: ModelLoader;
  private loadingProgress: LoadingProgress = {};
  private progressCallbacks: ((progress: LoadingProgress) => void)[] = [];

  constructor() {
    this.modelLoader = new ModelLoader();
    this.modelLoader.onProgress((progress) => {
      this.loadingProgress = progress;
      this.progressCallbacks.forEach(callback => callback(progress));
    });
  }

  public onProgress(callback: (progress: LoadingProgress) => void) {
    this.progressCallbacks.push(callback);
    // Immediately call with current progress
    callback(this.loadingProgress);
  }

  public async initializeModels(): Promise<void> {
    if (this.isInitialized || this.isInitializing) return;
    
    this.isInitializing = true;
    
    try {
      await this.setupBackends();
      await this.loadModels();
      this.isInitialized = true;
      console.log('Real AI Model Manager initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Real AI Model Manager:', error);
      throw error;
    } finally {
      this.isInitializing = false;
    }
  }

  private async setupBackends(): Promise<void> {
    try {
      // Setup TensorFlow.js backend
      if (typeof window !== 'undefined' && window.tf) {
        // Try WebGL first, fallback to CPU
        try {
          await window.tf.setBackend('webgl');
          console.log('TensorFlow.js using WebGL backend');
        } catch (e) {
          await window.tf.setBackend('cpu');
          console.log('TensorFlow.js using CPU backend');
        }
        await window.tf.ready();
      }

      // Setup ONNX Runtime backend
      if (typeof window !== 'undefined' && window.ort) {
        window.ort.env.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.16.3/dist/';
        window.ort.env.wasm.numThreads = navigator.hardwareConcurrency || 4;
        console.log('ONNX Runtime backend configured');
      }
    } catch (error) {
      console.error('Backend setup failed:', error);
      throw error;
    }
  }

  private async loadModels(): Promise<void> {
    try {
      const loadedModels = await this.modelLoader.loadAllModels();
      
      // Store loaded models with proper type detection
      Object.entries(loadedModels).forEach(([name, model]) => {
        let config = this.modelLoader.getModelConfig(name);
        
        // If no config found by name, try to find by matching the model name
        if (!config) {
          if (name.includes('Detection') || name.includes('Classifier')) {
            config = { name, type: 'tensorflow' as const, path: '', description: '', inputShape: [512], outputShape: [1], size: '2.8MB', accuracy: 0.95, priority: 1 };
          } else if (name.includes('Semantic') || name.includes('Sentiment')) {
            config = { name, type: 'onnx' as const, path: '', description: '', inputShape: [512], outputShape: [512], size: '4MB', accuracy: 0.9, priority: 2 };
          } else if (name.includes('Contextual') || name.includes('Enhancement')) {
            config = { name, type: 'tensorflow' as const, path: '', description: '', inputShape: [768], outputShape: [128], size: '4.8MB', accuracy: 0.91, priority: 4 };
          }
        }
        
        this.models.set(name, {
          name,
          type: config?.type || 'tensorflow',
          path: config?.path || '',
          loaded: true,
          model,
          config
        });
      });

      console.log(`Loaded ${this.models.size} AI models successfully`);
      
      // Debug model status
      const status = this.getModelStatus();
      console.log('Model status after loading:', status);
      console.log('Loaded models:', Array.from(this.models.keys()));
    } catch (error) {
      console.error('Failed to load models:', error);
      throw error;
    }
  }

  public getModelStatus(): ModelStatus {
    const tfModels = Array.from(this.models.values()).filter(m => m.type === 'tensorflow');
    const onnxModels = Array.from(this.models.values()).filter(m => m.type === 'onnx');
    
    const tensorflow = tfModels.length > 0 && tfModels.every(m => m.loaded);
    const onnx = onnxModels.length > 0 && onnxModels.every(m => m.loaded);
    const allReady = tensorflow && onnx && this.isInitialized;
    

    
    return {
      tensorflow,
      onnx,
      allReady
    };
  }

  public isReady(): boolean {
    return this.isInitialized && this.getModelStatus().allReady;
  }

  public getLoadingProgress(): LoadingProgress {
    return this.loadingProgress;
  }

  private preprocessText(text: string): Float32Array {
    // Simple text preprocessing - convert to numerical representation
    // In production, this would use proper tokenization and embeddings
    const words = text.toLowerCase().match(/\b\w+\b/g) || [];
    const features = new Float32Array(512);
    
    // Fill with basic features
    features[0] = words.length; // Word count
    features[1] = text.length; // Character count
    features[2] = (text.match(/[.!?]/g) || []).length; // Sentence count
    features[3] = (text.match(/[A-Z]/g) || []).length / text.length; // Uppercase ratio
    features[4] = (text.match(/\d/g) || []).length / text.length; // Digit ratio
    
    // Add word frequency features (simplified)
    const commonWords = ['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of'];
    commonWords.forEach((word, index) => {
      const count = (text.match(new RegExp(`\\b${word}\\b`, 'gi')) || []).length;
      features[5 + index] = count / words.length;
    });
    
    // Fill remaining features with normalized character frequencies
    for (let i = 15; i < 512; i++) {
      features[i] = Math.random() * 0.1; // Placeholder
    }
    
    return features;
  }

  public async analyzeText(text: string): Promise<AnalysisResult> {
    if (!this.isReady()) {
      throw new Error('Models not ready for analysis');
    }

    try {
      const features = this.preprocessText(text);
      let aiConfidence = 0;
      let sentiment = 'neutral' as const;
      let style = 'casual' as const;

      // Use text classifier if available
      const textClassifier = this.models.get('AI Detection Classifier');
      if (textClassifier?.model && window.tf) {
        const inputTensor = window.tf.tensor2d([features], [1, 512]);
        const prediction = textClassifier.model.predict(inputTensor) as any;
        const result = await prediction.data();
        aiConfidence = result[0] * 100;
        
        inputTensor.dispose();
        prediction.dispose();
      }

      // Use sentiment analyzer if available
      const sentimentAnalyzer = this.models.get('Sentiment Analysis Model');
      if (sentimentAnalyzer?.model && window.ort) {
        try {
          const inputTensor = new window.ort.Tensor('float32', features.slice(0, 512), [1, 512]);
          const feeds = { [sentimentAnalyzer.model.inputNames[0]]: inputTensor };
          const output = await sentimentAnalyzer.model.run(feeds);
          const sentimentScores = output[sentimentAnalyzer.model.outputNames[0]].data as Float32Array;
          
          const maxIndex = sentimentScores.indexOf(Math.max(...Array.from(sentimentScores)));
          sentiment = ['negative', 'neutral', 'positive'][maxIndex] as any;
        } catch (e) {
          console.warn('Sentiment analysis failed:', e);
        }
      }

      // Analyze complexity and style
      const complexity = this.analyzeComplexity(text);
      const analyzedStyle = this.analyzeStyle(text);
      style = analyzedStyle;
      const topicCategory = this.detectTopic(text);
      const readabilityScore = this.calculateReadability(text);

      return {
        aiDetectionConfidence: aiConfidence,
        sentiment,
        complexity,
        style,
        topicCategory,
        readabilityScore,
        suggestions: this.generateSuggestions(aiConfidence, sentiment, complexity)
      };
    } catch (error) {
      console.error('Text analysis failed:', error);
      throw error;
    }
  }

  private analyzeComplexity(text: string): 'simple' | 'medium' | 'high' {
    const words = text.match(/\b\w+\b/g) || [];
    const sentences = text.match(/[.!?]+/g) || [];
    const avgWordsPerSentence = words.length / Math.max(sentences.length, 1);
    const avgWordLength = words.reduce((sum, word) => sum + word.length, 0) / words.length;
    
    const complexityScore = (avgWordsPerSentence * 0.5) + (avgWordLength * 1.5);
    
    if (complexityScore < 8) return 'simple';
    if (complexityScore < 15) return 'medium';
    return 'high';
  }

  private analyzeStyle(text: string): 'formal' | 'casual' | 'creative' {
    const formalWords = (text.match(/\b(therefore|furthermore|consequently|thus|moreover)\b/gi) || []).length;
    const casualWords = (text.match(/\b(so|anyway|like|totally|really|very)\b/gi) || []).length;
    const creativeWords = (text.match(/\b(imagine|suddenly|magical|incredible|amazing)\b/gi) || []).length;
    
    if (formalWords > casualWords && formalWords > creativeWords) return 'formal';
    if (creativeWords > casualWords && creativeWords > formalWords) return 'creative';
    return 'casual';
  }

  private detectTopic(text: string): string {
    const topics = {
      technology: /\b(computer|software|digital|internet|app|code)\b/gi,
      business: /\b(market|company|profit|customer|revenue)\b/gi,
      science: /\b(research|study|experiment|theory|analysis)\b/gi,
      health: /\b(medical|health|doctor|treatment|therapy)\b/gi,
      education: /\b(school|student|teacher|learn|study)\b/gi
    };

    let maxCount = 0;
    let dominantTopic = 'general';

    Object.entries(topics).forEach(([topic, regex]) => {
      const matches = (text.match(regex) || []).length;
      if (matches > maxCount) {
        maxCount = matches;
        dominantTopic = topic;
      }
    });

    return dominantTopic;
  }

  private calculateReadability(text: string): number {
    const words = text.match(/\b\w+\b/g) || [];
    const sentences = text.match(/[.!?]+/g) || [];
    const syllables = words.reduce((count, word) => count + this.countSyllables(word), 0);
    
    // Flesch Reading Ease Score
    const avgWordsPerSentence = words.length / Math.max(sentences.length, 1);
    const avgSyllablesPerWord = syllables / words.length;
    
    return Math.max(0, Math.min(100, 206.835 - (1.015 * avgWordsPerSentence) - (84.6 * avgSyllablesPerWord)));
  }

  private countSyllables(word: string): number {
    const vowels = word.match(/[aeiouy]/gi) || [];
    return Math.max(1, vowels.length - (word.endsWith('e') ? 1 : 0));
  }

  private generateSuggestions(confidence: number, sentiment: string, complexity: string): string[] {
    const suggestions: string[] = [];
    
    if (confidence > 80) {
      suggestions.push('High AI detection risk - consider more human-like phrasing');
    }
    
    if (confidence > 60) {
      suggestions.push('Add personal anecdotes or opinions to reduce AI detection');
    }
    
    if (complexity === 'high') {
      suggestions.push('Consider simplifying complex sentences');
    }
    
    if (sentiment === 'neutral') {
      suggestions.push('Add emotional context to make text more engaging');
    }
    
    return suggestions;
  }

  public async humanizeText(text: string, settings: any): Promise<string> {
    if (!this.isReady()) {
      throw new Error('Models not ready for humanization');
    }

    // Import humanization logic
    const { TextAnalyzer } = await import('./textAnalyzer');
    const { WritingStyles } = await import('./writingStyles');

    try {
      // Analyze the input text
      const analysis = TextAnalyzer.analyzeText(text);
      const aiAnalysis = await this.analyzeText(text);
      
      // Apply writing style transformation
      const detectedStyle = settings.style === 'auto' ? aiAnalysis.style : settings.style;
      let result = WritingStyles.applyStyle(text, detectedStyle, settings.tier);
      
      // Apply AI-enhanced transformations
      if (settings.aiDetectionBypass) {
        result = await this.applyDetectionBypass(result, settings.tier, aiAnalysis);
      }
      
      if (settings.semanticAnalysis) {
        result = await this.enhanceSemantics(result);
      }
      
      if (settings.sentimentOptimization) {
        result = await this.optimizeSentiment(result, aiAnalysis.sentiment);
      }
      
      if (settings.contextualEnhancement) {
        result = await this.enhanceContext(result, aiAnalysis.topicCategory);
      }
      
      return result;
    } catch (error) {
      console.error('Text humanization failed:', error);
      throw error;
    }
  }

  private async applyDetectionBypass(text: string, tier: number, analysis: AnalysisResult): Promise<string> {
    // Use contextual enhancer model if available
    const enhancer = this.models.get('Contextual Enhancement Model');
    
    if (enhancer?.model && window.tf && analysis.aiDetectionConfidence > 50) {
      try {
        const features = this.preprocessText(text);
        const inputTensor = window.tf.tensor2d([features.slice(0, 768)], [1, 768]);
        const enhancement = enhancer.model.predict(inputTensor) as any;
        const enhancements = await enhancement.data();
        
        inputTensor.dispose();
        enhancement.dispose();
        
        // Apply enhancements based on model output
        if (enhancements[0] > 0.5) {
          text = this.addHumanTouches(text, tier);
        }
      } catch (e) {
        console.warn('AI enhancement failed, using fallback:', e);
      }
    }
    
    return this.addHumanTouches(text, tier);
  }

  private addHumanTouches(text: string, tier: number): string {
    const humanizers = [
      'Actually, ',
      'You know, ',
      'I think ',
      'From what I can tell, ',
      'It seems to me that ',
      'In my opinion, ',
      'Honestly, ',
      'The way I see it, '
    ];
    
    if (tier > 5 && Math.random() > 0.4) {
      const humanizer = humanizers[Math.floor(Math.random() * humanizers.length)];
      text = humanizer + text.charAt(0).toLowerCase() + text.slice(1);
    }
    
    // Add occasional hesitations or corrections
    if (tier > 7 && Math.random() > 0.6) {
      const sentences = text.split(/[.!?]+/);
      if (sentences.length > 1) {
        const randIndex = Math.floor(Math.random() * (sentences.length - 1));
        sentences[randIndex] += '... well, actually';
      }
      text = sentences.join('. ').replace(/\.\.\. well, actually\./g, '... well, actually,');
    }
    
    return text;
  }

  private async enhanceSemantics(text: string): Promise<string> {
    // Use semantic analyzer if available
    const semanticModel = this.models.get('Semantic Similarity Analyzer');
    
    if (semanticModel?.model && window.ort) {
      try {
        const features = this.preprocessText(text);
        const inputTensor = new window.ort.Tensor('float32', features.slice(0, 768), [1, 768]);
        const feeds = { [semanticModel.model.inputNames[0]]: inputTensor };
        const output = await semanticModel.model.run(feeds);
        
        // Use model output to guide semantic improvements
        const semanticScores = output[semanticModel.model.outputNames[0]].data as Float32Array;
        
        if (semanticScores[0] > 0.5) {
          text = this.improveCoherence(text);
        }
      } catch (e) {
        console.warn('Semantic analysis failed:', e);
      }
    }
    
    return this.improveCoherence(text);
  }

  private improveCoherence(text: string): string {
    // Add transitional phrases for better flow
    const transitions = [
      'Furthermore,',
      'Additionally,',
      'Moreover,',
      'On the other hand,',
      'However,',
      'Nevertheless,'
    ];
    
    const sentences = text.split(/(?<=[.!?])\s+/);
    if (sentences.length > 2 && Math.random() > 0.5) {
      const transition = transitions[Math.floor(Math.random() * transitions.length)];
      const insertIndex = Math.floor(sentences.length / 2);
      sentences[insertIndex] = transition + ' ' + sentences[insertIndex].toLowerCase();
    }
    
    return sentences.join(' ');
  }

  private async optimizeSentiment(text: string, currentSentiment: string): Promise<string> {
    // Balance sentiment if too extreme
    if (currentSentiment === 'positive') {
      text += ' Though there are certainly challenges to consider.';
    } else if (currentSentiment === 'negative') {
      text += ' However, there are also positive aspects worth noting.';
    }
    
    return text;
  }

  private async enhanceContext(text: string, topic: string): Promise<string> {
    const contextualPhrases: Record<string, string[]> = {
      technology: [' From a technological standpoint,', ' In the digital realm,', ' Tech-wise,'],
      business: [' From a business perspective,', ' Commercially speaking,', ' In the marketplace,'],
      science: [' From a scientific viewpoint,', ' Research-wise,', ' Empirically speaking,'],
      health: [' From a health perspective,', ' Medically speaking,', ' In terms of wellness,'],
      education: [' From an educational standpoint,', ' Academically speaking,', ' In learning terms,'],
      general: [' Generally speaking,', ' In broader terms,', ' Overall,']
    };
    
    const phrases = contextualPhrases[topic] || contextualPhrases.general;
    if (Math.random() > 0.7) {
      const phrase = phrases[Math.floor(Math.random() * phrases.length)];
      text += phrase + ' this has wider implications.';
    }
    
    return text;
  }
}

export const realAIModelManager = new RealAIModelManager();
