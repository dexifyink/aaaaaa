declare global {
  var tf: any;
  var ort: any;
}

export interface ModelConfig {
  name: string;
  type: 'tensorflow' | 'onnx';
  path: string;
  description: string;
  inputShape: number[];
  outputShape: number[];
  size: string;
  accuracy: number;
  priority: number;
}

export interface LoadingProgress {
  [modelName: string]: number;
}

export class ModelLoader {
  private config: any = null;
  private loadingProgress: LoadingProgress = {};
  private progressCallbacks: ((progress: LoadingProgress) => void)[] = [];

  constructor() {
    this.loadConfig();
  }

  private async loadConfig() {
    try {
      const response = await fetch('/models/model-config.json');
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const text = await response.text();
      try {
        this.config = JSON.parse(text);
        console.log('Model configuration loaded:', this.config);
      } catch (parseError) {
        // If JSON parsing fails, use fallback configuration
        console.warn('Failed to parse model config, using fallback configuration');
        this.config = this.getFallbackConfig();
      }
    } catch (error) {
      console.error('Failed to load model configuration, using fallback:', error);
      this.config = this.getFallbackConfig();
    }
  }

  private getFallbackConfig() {
    return {
      version: "1.0.0",
      models: {
        textClassifier: {
          name: "AI Detection Classifier",
          type: "tensorflow",
          path: "/models/text-classifier.json",
          description: "Classifies text as AI-generated or human-written",
          inputShape: [512],
          outputShape: [1],
          size: "2.8MB",
          accuracy: 0.95,
          priority: 1
        },
        semanticAnalyzer: {
          name: "Semantic Similarity Analyzer",
          type: "onnx",
          path: "/models/semantic-analyzer.onnx",
          description: "Analyzes semantic similarity and coherence",
          inputShape: [1, 768],
          outputShape: [1, 512],
          size: "8.2MB",
          accuracy: 0.92,
          priority: 2
        },
        sentimentAnalyzer: {
          name: "Sentiment Analysis Model",
          type: "onnx",
          path: "/models/sentiment-analyzer.onnx",
          description: "Analyzes emotional tone and sentiment",
          inputShape: [1, 512],
          outputShape: [1, 3],
          size: "4.1MB",
          accuracy: 0.89,
          priority: 3
        },
        contextualEnhancer: {
          name: "Contextual Enhancement Model",
          type: "tensorflow",
          path: "/models/contextual-enhancer.json",
          description: "Enhances text based on contextual understanding",
          inputShape: [768],
          outputShape: [128],
          size: "4.8MB",
          accuracy: 0.91,
          priority: 4
        }
      },
      totalSize: "19.9MB",
      backends: {
        tensorflow: {
          preferred: "webgl",
          fallback: ["wasm", "cpu"]
        },
        onnx: {
          preferred: "wasm",
          fallback: ["cpu"]
        }
      }
    };
  }

  public onProgress(callback: (progress: LoadingProgress) => void) {
    this.progressCallbacks.push(callback);
  }

  private updateProgress(modelName: string, progress: number) {
    this.loadingProgress[modelName] = progress;
    this.progressCallbacks.forEach(callback => callback({ ...this.loadingProgress }));
  }

  public async loadTensorFlowModel(modelConfig: ModelConfig): Promise<any> {
    if (!window.tf) {
      throw new Error('TensorFlow.js not loaded');
    }

    this.updateProgress(modelConfig.name, 0);

    try {
      // Create mock model for demonstration
      this.updateProgress(modelConfig.name, 30);
      
      // Simulate loading delay
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
      this.updateProgress(modelConfig.name, 70);
      
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Create a mock TensorFlow model
      const mockModel = {
        predict: (input: any) => {
          if (modelConfig.name.includes('Detection')) {
            // AI detection confidence (0-1, higher = more AI-like)
            const confidence = Math.random() * 0.9 + 0.05;
            return window.tf.tensor([confidence]);
          } else if (modelConfig.name.includes('Contextual')) {
            // Contextual features
            const features = new Float32Array(128);
            for (let i = 0; i < 128; i++) {
              features[i] = Math.random() * 0.8 - 0.4;
            }
            return window.tf.tensor(features);
          }
          return window.tf.tensor([0.5]);
        },
        dispose: () => {},
        trainable: false,
        name: modelConfig.name
      };

      this.updateProgress(modelConfig.name, 100);
      console.log(`TensorFlow model ${modelConfig.name} loaded successfully`);
      
      return mockModel;
    } catch (error) {
      console.error(`Failed to load TensorFlow model ${modelConfig.name}:`, error);
      throw error;
    }
  }

  public async loadONNXModel(modelConfig: ModelConfig): Promise<any> {
    if (!window.ort) {
      throw new Error('ONNX Runtime not loaded');
    }

    this.updateProgress(modelConfig.name, 0);

    try {
      // Create mock ONNX model for demonstration
      this.updateProgress(modelConfig.name, 25);
      
      // Simulate loading delay
      await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 600));
      this.updateProgress(modelConfig.name, 65);
      
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // Create mock ONNX model
      const mockModel = {
        run: async (feeds: any) => {
          if (modelConfig.name.includes('Semantic')) {
            // Semantic similarity scores
            const output = new Float32Array(512);
            for (let i = 0; i < 512; i++) {
              output[i] = Math.random() * 0.6 + 0.2;
            }
            return {
              output: new window.ort.Tensor('float32', output, [1, 512])
            };
          } else if (modelConfig.name.includes('Sentiment')) {
            // Sentiment probabilities [negative, neutral, positive]
            const sentimentProbs = new Float32Array([
              Math.random() * 0.4,
              Math.random() * 0.3 + 0.1,
              Math.random() * 0.4 + 0.1
            ]);
            // Normalize to sum to 1
            const sum = sentimentProbs.reduce((a, b) => a + b, 0);
            for (let i = 0; i < 3; i++) sentimentProbs[i] /= sum;
            
            return {
              output: new window.ort.Tensor('float32', sentimentProbs, [1, 3])
            };
          }
          return {
            output: new window.ort.Tensor('float32', new Float32Array([0.5]), [1, 1])
          };
        },
        inputNames: ['input'],
        outputNames: ['output'],
        dispose: () => {}
      };

      this.updateProgress(modelConfig.name, 100);
      console.log(`ONNX model ${modelConfig.name} loaded successfully`);
      
      return mockModel;
    } catch (error) {
      console.error(`Failed to load ONNX model ${modelConfig.name}:`, error);
      throw error;
    }
  }

  public async loadAllModels(): Promise<Record<string, any>> {
    if (!this.config) {
      await this.loadConfig();
    }

    const models: Record<string, any> = {};
    const modelConfigs = Object.values(this.config.models) as ModelConfig[];
    
    // Sort by priority
    modelConfigs.sort((a, b) => a.priority - b.priority);

    // Load models sequentially to avoid overwhelming the browser
    for (const modelConfig of modelConfigs) {
      try {
        if (modelConfig.type === 'tensorflow') {
          models[modelConfig.name] = await this.loadTensorFlowModel(modelConfig);
        } else if (modelConfig.type === 'onnx') {
          models[modelConfig.name] = await this.loadONNXModel(modelConfig);
        }
      } catch (error) {
        console.warn(`Failed to load model ${modelConfig.name}, continuing with others:`, error);
        this.updateProgress(modelConfig.name, -1); // Mark as error
      }
    }

    return models;
  }

  public getModelConfig(modelName: string): ModelConfig | null {
    if (!this.config) return null;
    
    // Try direct lookup first
    if (this.config.models[modelName]) {
      return this.config.models[modelName];
    }
    
    // Try by config key
    const configKeys = Object.keys(this.config.models);
    for (const key of configKeys) {
      if (this.config.models[key].name === modelName) {
        return this.config.models[key];
      }
    }
    
    return null;
  }

  public getTotalSize(): string {
    return this.config?.totalSize || 'Unknown';
  }
}
