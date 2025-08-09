export class WritingStyles {
  static applyStyle(text: string, style: 'casual' | 'formal' | 'creative', tier: number): string {
    let result = text;
    
    // Apply base transformations based on tier intensity
    result = this.applyTierTransformations(result, tier);
    
    // Apply style-specific transformations
    switch (style) {
      case 'casual':
        result = this.applyCasualStyle(result, tier);
        break;
      case 'formal':
        result = this.applyFormalStyle(result, tier);
        break;
      case 'creative':
        result = this.applyCreativeStyle(result, tier);
        break;
    }
    
    return result;
  }
  
  private static applyTierTransformations(text: string, tier: number): string {
    let result = text;
    
    // Tier 1-3: Light transformations
    if (tier >= 1) {
      result = this.addVariedSentenceStarters(result);
      result = this.replaceTransitionWords(result);
      result = this.breakRoboticFormality(result);
    }
    
    // Tier 4-6: Moderate transformations
    if (tier >= 4) {
      result = this.breakUpLongSentences(result);
      result = this.addPersonalTouches(result);
      result = this.varyVocabulary(result);
      result = this.addCreativeGrammar(result);
      result = this.breakPredictableSyntax(result);
    }
    
    // Tier 7-8: Strong transformations
    if (tier >= 7) {
      result = this.restructureParagraphs(result);
      result = this.addConversationalElements(result);
      result = this.insertNaturalPauses(result);
      result = this.addImpersonalToPersonal(result);
      result = this.breakFormulaic(result);
    }
    
    // Tier 9-10: Maximum transformations
    if (tier >= 9) {
      result = this.addHumanImperfections(result);
      result = this.injectPersonality(result);
      result = this.addSubtleRedundancy(result);
      result = this.addColloquialLanguage(result);
      result = this.mixSentenceTypes(result);
    }
    
    return result;
  }
  
  private static applyCasualStyle(text: string, tier: number): string {
    let result = text;
    
    // Replace formal words with casual alternatives
    const casualReplacements: Record<string, string[]> = {
      'therefore': ['so', 'that\'s why', 'which means'],
      'furthermore': ['also', 'plus', 'and'],
      'however': ['but', 'though', 'still'],
      'consequently': ['so', 'as a result', 'that means'],
      'nevertheless': ['even so', 'but still', 'anyway'],
      'moreover': ['also', 'on top of that', 'plus'],
      'thus': ['so', 'this way', 'like this'],
      'accordingly': ['so', 'that\'s why', 'as expected'],
      'specifically': ['like', 'for example', 'such as'],
      'particularly': ['especially', 'really', 'in particular']
    };
    
    Object.entries(casualReplacements).forEach(([formal, casual]) => {
      const replacement = casual[Math.floor(Math.random() * casual.length)];
      const regex = new RegExp(`\\b${formal}\\b`, 'gi');
      result = result.replace(regex, replacement);
    });
    
    // Add contractions aggressively
    if (tier >= 2) {
      result = this.addContractions(result);
    }
    
    // Add filler words and informal expressions
    if (tier >= 3) {
      result = this.addCasualExpressions(result);
    }
    
    // Add more casual transformations for higher tiers
    if (tier >= 5) {
      result = this.addImageryAndPersonalExperience(result);
      result = this.breakMechanicalWriting(result);
    }
    
    if (tier >= 7) {
      result = this.addComplexityAndDepth(result);
      result = this.injectCreativityAndVariation(result);
    }
    
    return result;
  }
  
  private static applyFormalStyle(text: string, tier: number): string {
    let result = text;
    
    // Remove contractions
    result = this.removeContractions(result);
    
    // Replace casual words with formal alternatives
    const formalReplacements: Record<string, string[]> = {
      'so': ['therefore', 'consequently', 'thus'],
      'but': ['however', 'nevertheless', 'nonetheless'],
      'also': ['furthermore', 'additionally', 'moreover'],
      'like': ['such as', 'for instance', 'including'],
      'really': ['particularly', 'significantly', 'notably'],
      'very': ['considerably', 'substantially', 'exceptionally'],
      'big': ['substantial', 'significant', 'considerable'],
      'good': ['effective', 'beneficial', 'advantageous'],
      'bad': ['detrimental', 'unfavorable', 'problematic']
    };
    
    Object.entries(formalReplacements).forEach(([casual, formal]) => {
      const replacement = formal[Math.floor(Math.random() * formal.length)];
      const regex = new RegExp(`\\b${casual}\\b`, 'gi');
      if (tier >= 3) {
        result = result.replace(regex, replacement);
      }
    });
    
    return result;
  }
  
  private static applyCreativeStyle(text: string, tier: number): string {
    let result = text;
    
    // Add descriptive language
    if (tier >= 3) {
      result = this.addDescriptiveWords(result);
    }
    
    // Add metaphors and comparisons
    if (tier >= 5) {
      result = this.addCreativeComparisons(result);
    }
    
    // Enhance with sensory details
    if (tier >= 7) {
      result = this.addSensoryDetails(result);
    }
    
    return result;
  }
  
  private static addVariedSentenceStarters(text: string): string {
    const sentences = text.split(/(?<=[.!?])\s+/);
    const starters = [
      'Interestingly, ', 'Notably, ', 'As it turns out, ', 'What\'s fascinating is that ',
      'Remarkably, ', 'Surprisingly, ', 'It\'s worth noting that ', 'One thing to consider is that '
    ];
    
    return sentences.map((sentence, index) => {
      if (index > 0 && Math.random() < 0.3) {
        const starter = starters[Math.floor(Math.random() * starters.length)];
        return starter + sentence.charAt(0).toLowerCase() + sentence.slice(1);
      }
      return sentence;
    }).join(' ');
  }
  
  private static replaceTransitionWords(text: string): string {
    const transitions: Record<string, string[]> = {
      'However,': ['That said,', 'On the other hand,', 'But here\'s the thing –', 'Still,'],
      'Moreover,': ['What\'s more,', 'On top of that,', 'Another point is that', 'Plus,'],
      'Therefore,': ['So,', 'This means that', 'As a result,', 'That\'s why'],
      'Furthermore,': ['Also,', 'In addition,', 'Another thing is that', 'Beyond that,'],
      'In conclusion,': ['To wrap up,', 'The bottom line is', 'All in all,', 'To sum it up,']
    };
    
    let result = text;
    Object.entries(transitions).forEach(([formal, alternatives]) => {
      const replacement = alternatives[Math.floor(Math.random() * alternatives.length)];
      result = result.replace(new RegExp(formal, 'g'), replacement);
    });
    
    return result;
  }
  
  private static breakUpLongSentences(text: string): string {
    return text.replace(/([^.!?]{80,}?)(\s+(?:and|but|or|because|although|while|since)\s+)/g, (match, before, connector) => {
      const breakpoints = ['. ', '. However, ', '. But ', '. Also, '];
      const breakpoint = breakpoints[Math.floor(Math.random() * breakpoints.length)];
      const afterBreak = connector.trim().charAt(0).toUpperCase() + connector.trim().slice(1) + ' ';
      return before + breakpoint + afterBreak;
    });
  }
  
  private static addPersonalTouches(text: string): string {
    const personalPhrases = [
      'I think ', 'In my experience, ', 'From what I\'ve seen, ', 'Personally, ',
      'I believe ', 'It seems to me that ', 'I\'ve noticed that ', 'What I find interesting is '
    ];
    
    const sentences = text.split(/(?<=[.!?])\s+/);
    return sentences.map((sentence, index) => {
      if (index === 0 && Math.random() < 0.4) {
        const phrase = personalPhrases[Math.floor(Math.random() * personalPhrases.length)];
        return phrase + sentence.charAt(0).toLowerCase() + sentence.slice(1);
      }
      return sentence;
    }).join(' ');
  }
  
  private static varyVocabulary(text: string): string {
    const synonyms: Record<string, string[]> = {
      'important': ['crucial', 'vital', 'significant', 'essential', 'key'],
      'good': ['excellent', 'great', 'beneficial', 'positive', 'valuable'],
      'bad': ['poor', 'negative', 'problematic', 'concerning', 'unfavorable'],
      'show': ['demonstrate', 'reveal', 'indicate', 'display', 'illustrate'],
      'use': ['utilize', 'employ', 'apply', 'implement', 'leverage'],
      'make': ['create', 'develop', 'generate', 'produce', 'build'],
      'help': ['assist', 'support', 'aid', 'facilitate', 'enable']
    };
    
    let result = text;
    Object.entries(synonyms).forEach(([word, alternatives]) => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      result = result.replace(regex, (match) => {
        if (Math.random() < 0.3) {
          const replacement = alternatives[Math.floor(Math.random() * alternatives.length)];
          return match === word ? replacement : replacement.charAt(0).toUpperCase() + replacement.slice(1);
        }
        return match;
      });
    });
    
    return result;
  }
  
  private static addContractions(text: string): string {
    const contractions: Record<string, string> = {
      'do not': 'don\'t',
      'will not': 'won\'t',
      'cannot': 'can\'t',
      'it is': 'it\'s',
      'that is': 'that\'s',
      'there is': 'there\'s',
      'you are': 'you\'re',
      'they are': 'they\'re',
      'we are': 'we\'re',
      'I am': 'I\'m',
      'would not': 'wouldn\'t',
      'could not': 'couldn\'t',
      'should not': 'shouldn\'t'
    };
    
    let result = text;
    Object.entries(contractions).forEach(([full, contracted]) => {
      const regex = new RegExp(`\\b${full}\\b`, 'gi');
      result = result.replace(regex, contracted);
    });
    
    return result;
  }
  
  private static removeContractions(text: string): string {
    const expansions: Record<string, string> = {
      'don\'t': 'do not',
      'won\'t': 'will not',
      'can\'t': 'cannot',
      'it\'s': 'it is',
      'that\'s': 'that is',
      'there\'s': 'there is',
      'you\'re': 'you are',
      'they\'re': 'they are',
      'we\'re': 'we are',
      'I\'m': 'I am',
      'wouldn\'t': 'would not',
      'couldn\'t': 'could not',
      'shouldn\'t': 'should not'
    };
    
    let result = text;
    Object.entries(expansions).forEach(([contracted, full]) => {
      const regex = new RegExp(`\\b${contracted}\\b`, 'gi');
      result = result.replace(regex, full);
    });
    
    return result;
  }
  
  private static addCasualExpressions(text: string): string {
    const expressions = [
      'you know', 'I mean', 'sort of', 'kind of', 'pretty much',
      'basically', 'honestly', 'to be honest', 'actually'
    ];
    
    const sentences = text.split(/(?<=[.!?])\s+/);
    return sentences.map(sentence => {
      if (Math.random() < 0.2) {
        const expression = expressions[Math.floor(Math.random() * expressions.length)];
        const insertPoint = Math.floor(Math.random() * sentence.split(' ').length);
        const words = sentence.split(' ');
        words.splice(insertPoint, 0, expression + ',');
        return words.join(' ');
      }
      return sentence;
    }).join(' ');
  }
  
  private static addDescriptiveWords(text: string): string {
    const descriptors: Record<string, string[]> = {
      'process': ['intricate process', 'complex procedure', 'detailed method'],
      'system': ['sophisticated system', 'robust framework', 'comprehensive approach'],
      'method': ['innovative technique', 'effective strategy', 'proven methodology'],
      'result': ['remarkable outcome', 'significant finding', 'notable conclusion']
    };
    
    let result = text;
    Object.entries(descriptors).forEach(([word, enhanced]) => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      result = result.replace(regex, (match) => {
        if (Math.random() < 0.3) {
          const enhancement = enhanced[Math.floor(Math.random() * enhanced.length)];
          return match === word ? enhancement : enhancement.charAt(0).toUpperCase() + enhancement.slice(1);
        }
        return match;
      });
    });
    
    return result;
  }
  
  private static addCreativeComparisons(text: string): string {
    const comparisons = [
      'like a puzzle coming together',
      'as smooth as silk',
      'like finding a needle in a haystack',
      'as clear as crystal',
      'like pieces of a jigsaw puzzle'
    ];
    
    return text.replace(/\b(is|are|was|were)\s+(very|extremely|quite)\s+(important|significant|complex|simple|effective)\b/gi, 
      (match, verb, adverb, adjective) => {
        if (Math.random() < 0.3) {
          const comparison = comparisons[Math.floor(Math.random() * comparisons.length)];
          return `${verb} ${comparison}`;
        }
        return match;
      });
  }
  
  private static addSensoryDetails(text: string): string {
    const sensoryWords = [
      'visualize', 'imagine', 'picture', 'envision', 'see', 'feel', 'experience', 'witness'
    ];
    
    return text.replace(/\b(understand|know|realize|recognize)\b/gi, (match) => {
      if (Math.random() < 0.3) {
        const sensory = sensoryWords[Math.floor(Math.random() * sensoryWords.length)];
        return match === match.toLowerCase() ? sensory : sensory.charAt(0).toUpperCase() + sensory.slice(1);
      }
      return match;
    });
  }
  
  private static restructureParagraphs(text: string): string {
    const paragraphs = text.split('\n\n');
    return paragraphs.map(paragraph => {
      const sentences = paragraph.split(/(?<=[.!?])\s+/);
      if (sentences.length > 4) {
        // Break long paragraphs
        const midpoint = Math.floor(sentences.length / 2);
        return sentences.slice(0, midpoint).join(' ') + '\n\n' + sentences.slice(midpoint).join(' ');
      }
      return paragraph;
    }).join('\n\n');
  }
  
  private static addConversationalElements(text: string): string {
    const conversational = [
      'Here\'s the thing:', 'Now, you might be wondering:', 'Let me put it this way:',
      'Think about it:', 'Picture this:', 'Here\'s what I mean:'
    ];
    
    const sentences = text.split(/(?<=[.!?])\s+/);
    return sentences.map((sentence, index) => {
      if (index > 0 && index < sentences.length - 1 && Math.random() < 0.2) {
        const element = conversational[Math.floor(Math.random() * conversational.length)];
        return element + ' ' + sentence;
      }
      return sentence;
    }).join(' ');
  }
  
  private static insertNaturalPauses(text: string): string {
    const pauses = [' – ', ' ... ', ' (you know) ', ' – and I mean – '];
    
    return text.replace(/(\w+),\s+(\w+)/g, (match, before, after) => {
      if (Math.random() < 0.1) {
        const pause = pauses[Math.floor(Math.random() * pauses.length)];
        return before + pause + after;
      }
      return match;
    });
  }
  
  private static addHumanImperfections(text: string): string {
    // Add minor grammatical variations and imperfections
    return text.replace(/\bvery\s+(\w+)\b/g, (match, word) => {
      if (Math.random() < 0.3) {
        return Math.random() < 0.5 ? `really ${word}` : `pretty ${word}`;
      }
      return match;
    });
  }
  
  private static injectPersonality(text: string): string {
    const personalityMarkers = [
      'Honestly,', 'To be frank,', 'Between you and me,', 'If I\'m being honest,',
      'In my view,', 'From my perspective,', 'The way I see it,'
    ];
    
    const sentences = text.split(/(?<=[.!?])\s+/);
    return sentences.map((sentence, index) => {
      if (index === Math.floor(sentences.length / 2) && Math.random() < 0.4) {
        const marker = personalityMarkers[Math.floor(Math.random() * personalityMarkers.length)];
        return marker + ' ' + sentence.charAt(0).toLowerCase() + sentence.slice(1);
      }
      return sentence;
    }).join(' ');
  }
  
  private static addSubtleRedundancy(text: string): string {
    // Add slight redundancy that humans naturally include
    return text.replace(/\b(important|significant|crucial)\b/gi, (match) => {
      if (Math.random() < 0.2) {
        return `${match} and meaningful`;
      }
      return match;
    });
  }

  // New methods to specifically address AI detection issues

  private static breakRoboticFormality(text: string): string {
    // Replace overly formal connectors with more natural ones
    const roboticToNatural: Record<string, string[]> = {
      'Subsequently,': ['Then,', 'After that,', 'Next,'],
      'Accordingly,': ['So,', 'That\'s why,', 'Because of this,'],
      'Consequently,': ['So,', 'As a result,', 'This means'],
      'Nevertheless,': ['Still,', 'Even so,', 'But'],
      'Furthermore,': ['Also,', 'Plus,', 'And'],
      'Additionally,': ['Also,', 'On top of that,', 'What\'s more,']
    };

    let result = text;
    Object.entries(roboticToNatural).forEach(([robotic, natural]) => {
      const replacement = natural[Math.floor(Math.random() * natural.length)];
      result = result.replace(new RegExp(robotic, 'g'), replacement);
    });

    return result;
  }

  private static addCreativeGrammar(text: string): string {
    // Add creative grammar deviations typical of human writing
    let result = text;

    // Add sentence fragments for emphasis
    result = result.replace(/\. (This|That|Which) (is|was|are|were) (very|extremely|particularly) (\w+)/g, 
      '. $4. Very $4, actually.');

    // Add ellipses for trailing thoughts
    result = result.replace(/\b(interesting|important|significant)\./g, (match) => {
      if (Math.random() < 0.3) {
        return match.replace('.', '...');
      }
      return match;
    });

    // Add dashes for interrupting thoughts
    result = result.replace(/(\w+), (\w+)/g, (match, word1, word2) => {
      if (Math.random() < 0.15) {
        return `${word1} – ${word2}`;
      }
      return match;
    });

    return result;
  }

  private static breakPredictableSyntax(text: string): string {
    const sentences = text.split(/(?<=[.!?])\s+/);
    
    return sentences.map((sentence, index) => {
      // Vary sentence openings
      if (index > 0 && Math.random() < 0.4) {
        const starters = [
          'Now, ', 'Well, ', 'Look, ', 'See, ', 'Listen, ', 'Right, '
        ];
        const starter = starters[Math.floor(Math.random() * starters.length)];
        return starter + sentence.charAt(0).toLowerCase() + sentence.slice(1);
      }

      // Add question forms occasionally
      if (Math.random() < 0.2 && !sentence.includes('?')) {
        return sentence.replace(/\.$/, ', right?');
      }

      // Add exclamations for emphasis
      if (Math.random() < 0.15 && sentence.includes('really') || sentence.includes('very')) {
        return sentence.replace(/\.$/, '!');
      }

      return sentence;
    }).join(' ');
  }

  private static addImpersonalToPersonal(text: string): string {
    // Transform impersonal constructions to personal ones
    const impersonalToPersonal: Record<string, string[]> = {
      'It is important to note that': ['I should mention that', 'What\'s worth noting is that', 'I think it\'s important that'],
      'It can be concluded that': ['I\'d say that', 'My take is that', 'I think'],
      'It should be considered that': ['You should think about how', 'Consider that', 'Keep in mind that'],
      'One might argue that': ['Some people think that', 'You could argue that', 'I\'ve heard people say that'],
      'It is evident that': ['It\'s clear that', 'Obviously', 'You can see that'],
      'Research indicates that': ['Studies show that', 'From what I\'ve read', 'Research tells us that']
    };

    let result = text;
    Object.entries(impersonalToPersonal).forEach(([impersonal, personal]) => {
      const replacement = personal[Math.floor(Math.random() * personal.length)];
      result = result.replace(new RegExp(impersonal, 'gi'), replacement);
    });

    return result;
  }

  private static breakFormulaic(text: string): string {
    // Break up formulaic transitional phrases
    const formulaicBreakers = [
      'you know what?', 'here\'s the thing', 'let me put it this way', 
      'think about it', 'here\'s what I mean', 'picture this'
    ];

    const sentences = text.split(/(?<=[.!?])\s+/);
    
    return sentences.map((sentence, index) => {
      // Insert natural breaks in formulaic flow
      if (index === Math.floor(sentences.length / 2) && Math.random() < 0.3) {
        const breaker = formulaicBreakers[Math.floor(Math.random() * formulaicBreakers.length)];
        return breaker.charAt(0).toUpperCase() + breaker.slice(1) + ' – ' + sentence.charAt(0).toLowerCase() + sentence.slice(1);
      }
      return sentence;
    }).join(' ');
  }

  private static addColloquialLanguage(text: string): string {
    // Replace technical/precise words with colloquial alternatives
    const technicalToColloquial: Record<string, string[]> = {
      'utilize': ['use', 'work with', 'make use of'],
      'demonstrate': ['show', 'prove', 'make clear'],
      'facilitate': ['help', 'make easier', 'enable'],
      'implement': ['put in place', 'set up', 'use'],
      'subsequent': ['next', 'following', 'later'],
      'prior': ['before', 'earlier', 'previous'],
      'commence': ['start', 'begin', 'get going'],
      'terminate': ['end', 'stop', 'finish'],
      'substantial': ['big', 'major', 'significant'],
      'approximately': ['about', 'around', 'roughly']
    };

    let result = text;
    Object.entries(technicalToColloquial).forEach(([technical, colloquial]) => {
      const replacement = colloquial[Math.floor(Math.random() * colloquial.length)];
      const regex = new RegExp(`\\b${technical}\\b`, 'gi');
      result = result.replace(regex, replacement);
    });

    return result;
  }

  private static mixSentenceTypes(text: string): string {
    const sentences = text.split(/(?<=[.!?])\s+/);
    
    return sentences.map((sentence, index) => {
      // Add rhetorical questions
      if (index > 0 && Math.random() < 0.25 && !sentence.includes('?')) {
        const questionStarters = ['Why?', 'How so?', 'What does this mean?', 'Think about it –'];
        const question = questionStarters[Math.floor(Math.random() * questionStarters.length)];
        return question + ' ' + sentence;
      }

      // Add short emphatic statements
      if (Math.random() < 0.2) {
        const emphasis = ['Exactly.', 'Right.', 'True.', 'Fair point.'];
        const emphatic = emphasis[Math.floor(Math.random() * emphasis.length)];
        return sentence + ' ' + emphatic;
      }

      // Convert some statements to questions for engagement
      if (Math.random() < 0.15 && sentence.includes('is') && !sentence.includes('?')) {
        return sentence.replace(/(\w+) is (\w+)/, 'Is $1 really $2?');
      }

      return sentence;
    }).join(' ');
  }

  // Additional methods to address specific AI detection issues

  private static addImageryAndPersonalExperience(text: string): string {
    // Replace functional words with imagery-rich alternatives
    const functionalToImagery: Record<string, string[]> = {
      'shows': ['paints a picture of', 'reveals like sunlight through clouds', 'unveils'],
      'proves': ['drives home the point that', 'hammers home that', 'makes crystal clear that'],
      'indicates': ['points to like a compass needle', 'suggests as clearly as footprints in snow', 'hints at'],
      'explains': ['breaks down like a teacher with infinite patience', 'walks us through', 'unpacks'],
      'describes': ['sketches out', 'brings to life', 'captures the essence of'],
      'reveals': ['pulls back the curtain on', 'shines a spotlight on', 'exposes like an x-ray']
    };

    let result = text;
    Object.entries(functionalToImagery).forEach(([functional, imagery]) => {
      const replacement = imagery[Math.floor(Math.random() * imagery.length)];
      const regex = new RegExp(`\\b${functional}\\b`, 'gi');
      if (Math.random() < 0.4) {
        result = result.replace(regex, replacement);
      }
    });

    // Add personal experience markers
    const personalMarkers = [
      'From my experience,', 'I\'ve found that', 'What I\'ve noticed is', 'In my mind,', 
      'The way I see it,', 'I remember when', 'It reminds me of'
    ];

    const sentences = result.split(/(?<=[.!?])\s+/);
    if (sentences.length > 2 && Math.random() < 0.3) {
      const marker = personalMarkers[Math.floor(Math.random() * personalMarkers.length)];
      const insertIndex = Math.floor(sentences.length / 3);
      sentences[insertIndex] = marker + ' ' + sentences[insertIndex].charAt(0).toLowerCase() + sentences[insertIndex].slice(1);
    }

    return sentences.join(' ');
  }

  private static breakMechanicalWriting(text: string): string {
    // Add literary devices to break mechanical feel
    let result = text;

    // Add metaphors and similes
    const literaryDevices = [
      { pattern: /\bis very important\b/gi, replacement: 'is like the foundation of a building' },
      { pattern: /\bis significant\b/gi, replacement: 'weighs heavy on the scales' },
      { pattern: /\bis complex\b/gi, replacement: 'is like untangling a web' },
      { pattern: /\bis simple\b/gi, replacement: 'is as clear as a mountain stream' },
      { pattern: /\bis difficult\b/gi, replacement: 'is like climbing uphill' },
      { pattern: /\bis easy\b/gi, replacement: 'flows like water downhill' }
    ];

    literaryDevices.forEach(({ pattern, replacement }) => {
      if (Math.random() < 0.3) {
        result = result.replace(pattern, replacement);
      }
    });

    // Add sensory language
    result = result.replace(/\b(understand|know)\b/gi, (match) => {
      const sensoryAlts = ['feel in your bones', 'see with clarity', 'grasp intuitively', 'sense deeply'];
      if (Math.random() < 0.25) {
        const alt = sensoryAlts[Math.floor(Math.random() * sensoryAlts.length)];
        return match === match.toLowerCase() ? alt : alt.charAt(0).toUpperCase() + alt.slice(1);
      }
      return match;
    });

    return result;
  }

  private static addComplexityAndDepth(text: string): string {
    // Break linear structure by adding nested thoughts
    const sentences = text.split(/(?<=[.!?])\s+/);
    
    return sentences.map((sentence, index) => {
      // Add parenthetical thoughts for depth
      if (Math.random() < 0.2 && sentence.length > 50) {
        const insertPoint = Math.floor(sentence.length / 2);
        const parentheticals = [
          '(and this is crucial)', '(bear with me here)', '(I know, I know)', 
          '(trust me on this)', '(here\'s where it gets interesting)', '(stick with me)'
        ];
        const parenthetical = parentheticals[Math.floor(Math.random() * parentheticals.length)];
        return sentence.slice(0, insertPoint) + ' ' + parenthetical + ' ' + sentence.slice(insertPoint);
      }

      // Add multiple themes within sentences
      if (Math.random() < 0.15) {
        const connectors = [
          ' – but here\'s the twist –', ' – and here\'s what\'s fascinating –', 
          ' – though there\'s more to it –', ' – but wait, there\'s more –'
        ];
        const connector = connectors[Math.floor(Math.random() * connectors.length)];
        return sentence.replace(/,/g, connector);
      }

      return sentence;
    }).join(' ');
  }

  private static injectCreativityAndVariation(text: string): string {
    let result = text;

    // Add creative word play
    result = result.replace(/\b(the same|identical|similar)\b/gi, (match) => {
      const creative = ['cut from the same cloth', 'two peas in a pod', 'birds of a feather'];
      if (Math.random() < 0.3) {
        const replacement = creative[Math.floor(Math.random() * creative.length)];
        return replacement;
      }
      return match;
    });

    // Add rhythm variation through punctuation
    result = result.replace(/\. /g, (match) => {
      const variations = ['. ', '... ', '! ', ' – '];
      if (Math.random() < 0.2) {
        return variations[Math.floor(Math.random() * variations.length)];
      }
      return match;
    });

    // Add creative emphasis
    result = result.replace(/\b(really|very|extremely)\s+(\w+)\b/gi, (match, intensifier, word) => {
      if (Math.random() < 0.3) {
        const creativeIntensifiers = [
          `*${word}*`, `${word} (and I mean ${word})`, `${word} to the core`, 
          `${word} through and through`, `absolutely ${word}`
        ];
        return creativeIntensifiers[Math.floor(Math.random() * creativeIntensifiers.length)];
      }
      return match;
    });

    return result;
  }
}