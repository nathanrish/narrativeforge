import { GeneratedOutline, ToneType, LengthPreference, AdvancedOptions } from './article';
import { StyleProfile } from './style';

export type GenerationPhase = 'outline' | 'expansion' | 'polish';

export type GenerationStatus = 'idle' | 'generating' | 'complete' | 'error';

export interface GenerationRequest {
  topic: string;
  style: StyleProfile;
  tone: ToneType;
  lengthPreference: LengthPreference;
  thesis?: string;
  advancedOptions?: AdvancedOptions;
}

export interface OutlineRequest {
  topic: string;
  style: StyleProfile;
  tone: ToneType;
  lengthPreference: LengthPreference;
  thesis?: string;
  advancedOptions?: AdvancedOptions;
}

export interface SectionExpansionRequest {
  outline: GeneratedOutline;
  sectionIndex: number;
  style: StyleProfile;
  previousSections: string[];
  contextWindow: string;
}

export interface PolishRequest {
  draft: string;
  style: StyleProfile;
  focusAreas: Array<'flow' | 'tone' | 'redundancy' | 'transitions' | 'conclusion'>;
}

export interface StreamEvent {
  type: 'phase' | 'outline' | 'section' | 'polish' | 'complete' | 'error';
  data: {
    phase?: GenerationPhase;
    content?: string;
    sectionIndex?: number;
    progress?: number;
    articleId?: string;
    error?: string;
    outline?: GeneratedOutline;
  };
}

export interface GenerationState {
  status: GenerationStatus;
  phase: GenerationPhase | null;
  progress: number;
  streamingContent: string;
  outline: GeneratedOutline | null;
  sections: string[];
  error: string | null;
}
