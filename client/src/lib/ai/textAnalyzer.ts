export class TextAnalyzer {
  static analyzeText(text: string) {
    const words = text.match(/\b\w+\b/g) || [];
    const sentences = text.match(/[.!?]+/g) || [];
    const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);
    
    return {
      wordCount: words.length,
      sentenceCount: sentences.length,
      paragraphCount: paragraphs.length,
      avgWordsPerSentence: words.length / Math.max(sentences.length, 1),
      avgSentencesPerParagraph: sentences.length / Math.max(paragraphs.length, 1),
      
      // Detect AI characteristics
      formalityScore: this.calculateFormality(text),
      complexityScore: this.calculateComplexity(text),
      creativityScore: this.calculateCreativity(text),
      personalityScore: this.calculatePersonality(text),
      syntaxVariety: this.calculateSyntaxVariety(sentences),
      
      // Content analysis
      transitionWords: this.countTransitionWords(text),
      passiveVoice: this.countPassiveVoice(text),
      nominalizations: this.countNominalizations(text),
      qualifiers: this.countQualifiers(text),
    };
  }
  
  private static calculateFormality(text: string): number {
    const formalWords = /(therefore|furthermore|consequently|nevertheless|moreover|thus|hence|accordingly|specifically|particularly)/gi;
    const informalWords = /(so|anyway|like|totally|really|very|pretty|quite|kinda|sorta)/gi;
    
    const formalCount = (text.match(formalWords) || []).length;
    const informalCount = (text.match(informalWords) || []).length;
    const words = text.match(/\b\w+\b/g) || [];
    
    return Math.min(100, ((formalCount - informalCount) / words.length) * 1000 + 50);
  }
  
  private static calculateComplexity(text: string): number {
    const words = text.match(/\b\w+\b/g) || [];
    const sentences = text.match(/[.!?]+/g) || [];
    const avgWordLength = words.reduce((sum, word) => sum + word.length, 0) / words.length;
    const avgSentenceLength = words.length / Math.max(sentences.length, 1);
    
    return Math.min(100, (avgWordLength * 10) + (avgSentenceLength * 2));
  }
  
  private static calculateCreativity(text: string): number {
    const creativeWords = /(imagine|suddenly|magical|incredible|amazing|wonderful|brilliant|fantastic|extraordinary|magnificent)/gi;
    const metaphors = /(like|as|seems|appears|resembles)/gi;
    const emotions = /(feel|felt|emotion|heart|soul|passion|love|hate|fear|joy|excited|thrilled)/gi;
    
    const creativeCount = (text.match(creativeWords) || []).length;
    const metaphorCount = (text.match(metaphors) || []).length;
    const emotionCount = (text.match(emotions) || []).length;
    const words = text.match(/\b\w+\b/g) || [];
    
    return Math.min(100, ((creativeCount + metaphorCount + emotionCount) / words.length) * 1000);
  }
  
  private static calculatePersonality(text: string): number {
    const personalPronouns = /(I|me|my|mine|myself|we|us|our|ours|ourselves)/gi;
    const opinions = /(I think|I believe|in my opinion|personally|I feel|I suppose|I assume)/gi;
    const anecdotes = /(I remember|once|when I|last time|yesterday|recently)/gi;
    
    const pronounCount = (text.match(personalPronouns) || []).length;
    const opinionCount = (text.match(opinions) || []).length;
    const anecdoteCount = (text.match(anecdotes) || []).length;
    const words = text.match(/\b\w+\b/g) || [];
    
    return Math.min(100, ((pronounCount + opinionCount + anecdoteCount) / words.length) * 1000);
  }
  
  private static calculateSyntaxVariety(sentences: string[]): number {
    const patterns = {
      declarative: 0,
      interrogative: 0,
      exclamatory: 0,
      imperative: 0,
      compound: 0,
      complex: 0
    };
    
    sentences.forEach(sentence => {
      if (sentence.includes('?')) patterns.interrogative++;
      else if (sentence.includes('!')) patterns.exclamatory++;
      else if (sentence.match(/^(please|let|try|consider|remember)/i)) patterns.imperative++;
      else patterns.declarative++;
      
      if (sentence.includes(' and ') || sentence.includes(' but ') || sentence.includes(' or ')) {
        patterns.compound++;
      }
      if (sentence.includes(' because ') || sentence.includes(' although ') || sentence.includes(' while ')) {
        patterns.complex++;
      }
    });
    
    const nonZeroPatterns = Object.values(patterns).filter(count => count > 0).length;
    return Math.min(100, (nonZeroPatterns / 6) * 100);
  }
  
  private static countTransitionWords(text: string): number {
    const transitions = /(however|moreover|furthermore|therefore|consequently|nevertheless|additionally|similarly|likewise|meanwhile|subsequently|initially|finally|in conclusion)/gi;
    return (text.match(transitions) || []).length;
  }
  
  private static countPassiveVoice(text: string): number {
    const passivePatterns = /(was|were|is|are|been|being)\s+\w+(ed|en)\b/gi;
    return (text.match(passivePatterns) || []).length;
  }
  
  private static countNominalizations(text: string): number {
    const nominalizations = /(tion|sion|ment|ness|ity|ance|ence|ship|dom|hood)(\s|$|[.,!?])/gi;
    return (text.match(nominalizations) || []).length;
  }
  
  private static countQualifiers(text: string): number {
    const qualifiers = /(very|quite|rather|somewhat|fairly|pretty|really|extremely|incredibly|absolutely|completely|entirely|perfectly)/gi;
    return (text.match(qualifiers) || []).length;
  }
}