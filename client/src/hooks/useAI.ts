import { useState, useEffect } from 'react';
import { realAIModelManager, ModelStatus } from '@/lib/ai/realModelManager';
import { LoadingProgress } from '@/lib/ai/modelLoader';

export function useAI() {
  const [isLoading, setIsLoading] = useState(true);
  const [modelStatus, setModelStatus] = useState<ModelStatus>({
    tensorflow: false,
    onnx: false,
    allReady: false
  });
  const [loadingProgress, setLoadingProgress] = useState<LoadingProgress>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const initializeAI = async () => {
      try {
        setError(null);
        
        // Set up progress tracking
        realAIModelManager.onProgress((progress) => {
          if (mounted) {
            setLoadingProgress(progress);
          }
        });

        // Initialize models
        await realAIModelManager.initializeModels();
        
        if (mounted) {
          const status = realAIModelManager.getModelStatus();
          setModelStatus(status);
          setIsLoading(!status.allReady);
        }
      } catch (err) {
        console.error('Failed to initialize AI models:', err);
        if (mounted) {
          setError(err instanceof Error ? err.message : 'Failed to initialize AI models');
          setIsLoading(false);
        }
      }
    };

    initializeAI();

    // Check status periodically until ready
    const statusInterval = setInterval(() => {
      if (mounted) {
        const status = realAIModelManager.getModelStatus();
        setModelStatus(status);
        setIsLoading(!status.allReady);
        
        if (status.allReady) {
          clearInterval(statusInterval);
        }
      }
    }, 500);

    return () => {
      mounted = false;
      clearInterval(statusInterval);
    };
  }, []);

  const analyzeText = async (text: string) => {
    if (!text.trim()) {
      throw new Error('Text is required for analysis');
    }
    
    try {
      return await realAIModelManager.analyzeText(text);
    } catch (error) {
      console.error('Text analysis failed:', error);
      throw error;
    }
  };

  const humanizeText = async (text: string, settings: any) => {
    if (!text.trim()) {
      throw new Error('Text is required for humanization');
    }
    
    try {
      return await realAIModelManager.humanizeText(text, settings);
    } catch (error) {
      console.error('Text humanization failed:', error);
      throw error;
    }
  };

  return {
    isLoading,
    isReady: modelStatus.allReady && !isLoading,
    modelStatus,
    loadingProgress,
    error,
    analyzeText,
    humanizeText
  };
}
