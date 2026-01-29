export interface StyleCharacteristics {
  narrativeDepth: number;      // 1-10: storytelling vs. reporting
  sentenceComplexity: number;  // 1-10: simple vs. complex sentences
  anecdoteUsage: number;       // 1-10: frequency of personal stories
  analyticalDensity: number;   // 1-10: data/analysis vs. narrative
  emotionalTone: number;       // 1-10: detached vs. emotionally engaged
  pacingSpeed: number;         // 1-10: fast-paced vs. leisurely
  formalityLevel: number;      // 1-10: casual vs. formal
  humorFrequency: number;      // 1-10: serious vs. witty
}

export interface StyleStructure {
  openingStyle: 'anecdote' | 'thesis' | 'scene' | 'question' | 'statistic';
  paragraphLength: 'short' | 'medium' | 'long' | 'varied';
  transitionStyle: 'seamless' | 'explicit' | 'thematic';
  closingStyle: 'circular' | 'forward-looking' | 'reflective' | 'call-to-action';
}

export interface ContentGuidance {
  preferredSources: string[];
  avoidPatterns: string[];
  signaturePhrases: string[];
  thematicFocus: string[];
}

export interface StyleProfile {
  name: string;
  displayName: string;
  description: string;
  characteristics: StyleCharacteristics;
  structure: StyleStructure;
  contentGuidance: ContentGuidance;
  systemPrompt: string;
  outlinePrompt: string;
  expansionPrompt: string;
  polishPrompt: string;
}

export interface WritingStyle {
  id: string;
  name: string;
  displayName: string;
  description: string;
  styleProfile: StyleProfile;
  isActive: boolean;
  createdAt: string;
}
