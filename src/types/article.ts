export type ToneType = 
  | 'narrative'
  | 'investigative'
  | 'reflective'
  | 'critical'
  | 'conversational';

export type LengthPreference = 'short' | 'medium' | 'long';

export type ArticleStatus = 'draft' | 'generating' | 'complete' | 'error';

export interface AdvancedOptions {
  geographicFocus?: string;
  timePeriod?: string;
  audienceType?: string;
  thematicFocus?: string;
}

export interface Article {
  id: string;
  userId: string;
  styleId: string;
  title: string | null;
  topic: string;
  thesis: string | null;
  tone: ToneType;
  lengthPreference: LengthPreference;
  advancedOptions: AdvancedOptions;
  outline: string | null;
  content: string | null;
  status: ArticleStatus;
  wordCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ArticleVersion {
  id: string;
  articleId: string;
  versionNumber: number;
  content: string;
  changeDescription: string | null;
  createdAt: string;
}

export interface CreateArticleRequest {
  topic: string;
  styleId: string;
  tone?: ToneType;
  lengthPreference?: LengthPreference;
  thesis?: string;
  advancedOptions?: AdvancedOptions;
}

export interface GeneratedOutline {
  suggestedTitle: string;
  hook: {
    type: 'anecdote' | 'scene' | 'question' | 'statistic' | 'thesis';
    description: string;
  };
  sections: Array<{
    heading: string;
    purpose: string;
    keyPoints: string[];
    estimatedWords: number;
  }>;
  conclusion: {
    approach: string;
    keyTakeaway: string;
  };
  estimatedTotalWords: number;
}
