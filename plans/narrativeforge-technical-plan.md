# NarrativeForge Technical Architecture Plan

## Executive Summary

NarrativeForge is a web application that generates long-form articles in the stylistic voices of major publishers. This document outlines the complete technical architecture, implementation strategy, and detailed development plan.

---

## 1. Technology Stack

### Frontend
| Technology | Purpose | Rationale |
|------------|---------|-----------|
| **Next.js 14+** | Full-stack framework | App Router, Server Components, API routes, Vercel-optimized |
| **TypeScript** | Type safety | Improved DX, catch errors at compile time |
| **Tailwind CSS** | Styling | Rapid UI development, consistent design system |
| **shadcn/ui** | Component library | Accessible, customizable, built on Radix UI |
| **TipTap** | Rich text editor | Extensible, collaborative-ready, great DX |
| **Zustand** | State management | Lightweight, TypeScript-first |
| **React Query** | Server state | Caching, background refetching, optimistic updates |

### Backend
| Technology | Purpose | Rationale |
|------------|---------|-----------|
| **Next.js API Routes** | Backend API | Unified codebase, serverless functions |
| **Supabase** | Database + Auth | PostgreSQL, built-in auth, real-time subscriptions |
| **OpenRouter API** | LLM access | Multi-model support, unified API, fallback options |
| **Vercel AI SDK** | Streaming | Handles streaming responses elegantly |

### Infrastructure
| Technology | Purpose | Rationale |
|------------|---------|-----------|
| **Vercel** | Hosting | Edge functions, preview deployments, analytics |
| **Supabase** | Database hosting | Managed PostgreSQL, automatic backups |
| **Vercel Blob** | File storage | Export file storage for PDFs, DOCX |

---

## 2. System Architecture

### High-Level Architecture Diagram

```mermaid
flowchart TB
    subgraph Client [Browser Client]
        UI[React UI]
        Editor[TipTap Editor]
        State[Zustand Store]
    end

    subgraph Vercel [Vercel Edge]
        API[Next.js API Routes]
        Stream[Streaming Handler]
    end

    subgraph Services [External Services]
        OpenRouter[OpenRouter API]
        Supabase[(Supabase DB)]
        Blob[Vercel Blob]
    end

    UI --> API
    Editor --> State
    State --> API
    API --> Stream
    Stream --> OpenRouter
    API --> Supabase
    API --> Blob
    OpenRouter --> Stream
    Stream --> UI
```

### Request Flow for Article Generation

```mermaid
sequenceDiagram
    participant U as User
    participant UI as React UI
    participant API as API Route
    participant OR as OpenRouter
    participant DB as Supabase

    U->>UI: Submit topic + style
    UI->>API: POST /api/generate
    API->>DB: Log generation request
    
    rect rgb(240, 240, 250)
        Note over API,OR: Phase 1 - Outline Generation
        API->>OR: Generate outline prompt
        OR-->>API: Stream outline
        API-->>UI: Stream outline chunks
    end
    
    rect rgb(240, 250, 240)
        Note over API,OR: Phase 2 - Section Expansion
        loop For each section
            API->>OR: Expand section prompt
            OR-->>API: Stream section content
            API-->>UI: Stream content chunks
        end
    end
    
    rect rgb(250, 240, 240)
        Note over API,OR: Phase 3 - Editorial Polish
        API->>OR: Polish full article
        OR-->>API: Stream polished content
        API-->>UI: Stream final content
    end
    
    API->>DB: Save completed article
    UI->>U: Display final article
```

---

## 3. Database Schema

### Entity Relationship Diagram

```mermaid
erDiagram
    users ||--o{ articles : creates
    users ||--o{ api_usage : tracks
    articles ||--o{ article_versions : has
    articles }o--|| writing_styles : uses
    
    users {
        uuid id PK
        string email UK
        string encrypted_password
        timestamp created_at
        timestamp updated_at
    }
    
    writing_styles {
        uuid id PK
        string name UK
        string display_name
        text description
        jsonb style_profile
        boolean is_active
        timestamp created_at
    }
    
    articles {
        uuid id PK
        uuid user_id FK
        uuid style_id FK
        string title
        text topic
        text thesis
        string tone
        string length_preference
        jsonb advanced_options
        text outline
        text content
        string status
        integer word_count
        timestamp created_at
        timestamp updated_at
    }
    
    article_versions {
        uuid id PK
        uuid article_id FK
        integer version_number
        text content
        text change_description
        timestamp created_at
    }
    
    api_usage {
        uuid id PK
        uuid user_id FK
        string model_used
        integer tokens_input
        integer tokens_output
        decimal cost_usd
        timestamp created_at
    }
```

### Table Definitions

```sql
-- Users table (extends Supabase auth.users)
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Writing styles
CREATE TABLE public.writing_styles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT UNIQUE NOT NULL,
    display_name TEXT NOT NULL,
    description TEXT,
    style_profile JSONB NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Articles
CREATE TABLE public.articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    style_id UUID NOT NULL REFERENCES public.writing_styles(id),
    title TEXT,
    topic TEXT NOT NULL,
    thesis TEXT,
    tone TEXT DEFAULT 'narrative',
    length_preference TEXT DEFAULT 'medium',
    advanced_options JSONB DEFAULT '{}',
    outline TEXT,
    content TEXT,
    status TEXT DEFAULT 'draft',
    word_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Article versions for history
CREATE TABLE public.article_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    article_id UUID NOT NULL REFERENCES public.articles(id) ON DELETE CASCADE,
    version_number INTEGER NOT NULL,
    content TEXT NOT NULL,
    change_description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(article_id, version_number)
);

-- API usage tracking
CREATE TABLE public.api_usage (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    model_used TEXT NOT NULL,
    tokens_input INTEGER NOT NULL,
    tokens_output INTEGER NOT NULL,
    cost_usd DECIMAL(10, 6),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_articles_user_id ON public.articles(user_id);
CREATE INDEX idx_articles_created_at ON public.articles(created_at DESC);
CREATE INDEX idx_article_versions_article_id ON public.article_versions(article_id);
CREATE INDEX idx_api_usage_user_id ON public.api_usage(user_id);
```

---

## 4. Writing Style System

### Style Profile Structure

Each writing style is defined by a comprehensive profile that guides the LLM generation:

```typescript
interface StyleProfile {
  // Core identity
  name: string;
  displayName: string;
  description: string;
  
  // Voice characteristics (1-10 scale)
  characteristics: {
    narrativeDepth: number;      // How much storytelling vs. reporting
    sentenceComplexity: number;  // Simple vs. complex sentence structures
    anecdoteUsage: number;       // Frequency of personal stories/examples
    analyticalDensity: number;   // Data/analysis vs. narrative
    emotionalTone: number;       // Detached vs. emotionally engaged
    pacingSpeed: number;         // Fast-paced vs. leisurely
    formalityLevel: number;      // Casual vs. formal register
    humorFrequency: number;      // Serious vs. witty
  };
  
  // Structural preferences
  structure: {
    openingStyle: 'anecdote' | 'thesis' | 'scene' | 'question' | 'statistic';
    paragraphLength: 'short' | 'medium' | 'long' | 'varied';
    transitionStyle: 'seamless' | 'explicit' | 'thematic';
    closingStyle: 'circular' | 'forward-looking' | 'reflective' | 'call-to-action';
  };
  
  // Content guidance
  contentGuidance: {
    preferredSources: string[];     // Types of evidence to cite
    avoidPatterns: string[];        // Patterns to avoid
    signaturePhrases: string[];     // Characteristic phrases
    thematicFocus: string[];        // Common themes to weave in
  };
  
  // System prompt components
  systemPrompt: string;
  outlinePrompt: string;
  expansionPrompt: string;
  polishPrompt: string;
}
```

### Default Style Profiles

#### The New Yorker Style
```typescript
const newYorkerStyle: StyleProfile = {
  name: 'new-yorker',
  displayName: 'The New Yorker',
  description: 'Literary journalism with cultural depth and narrative elegance',
  characteristics: {
    narrativeDepth: 9,
    sentenceComplexity: 8,
    anecdoteUsage: 9,
    analyticalDensity: 6,
    emotionalTone: 7,
    pacingSpeed: 4,
    formalityLevel: 7,
    humorFrequency: 6,
  },
  structure: {
    openingStyle: 'scene',
    paragraphLength: 'varied',
    transitionStyle: 'seamless',
    closingStyle: 'reflective',
  },
  contentGuidance: {
    preferredSources: ['interviews', 'observations', 'historical context'],
    avoidPatterns: ['clickbait', 'listicles', 'sensationalism'],
    signaturePhrases: ['It turns out', 'In a sense', 'One might argue'],
    thematicFocus: ['cultural significance', 'human complexity', 'societal patterns'],
  },
  // ... prompts defined separately
};
```

#### New York Times Style
```typescript
const nytStyle: StyleProfile = {
  name: 'nyt',
  displayName: 'The New York Times',
  description: 'Authoritative reporting with clear thesis and evidence-driven structure',
  characteristics: {
    narrativeDepth: 6,
    sentenceComplexity: 6,
    anecdoteUsage: 5,
    analyticalDensity: 8,
    emotionalTone: 4,
    pacingSpeed: 6,
    formalityLevel: 8,
    humorFrequency: 2,
  },
  structure: {
    openingStyle: 'thesis',
    paragraphLength: 'medium',
    transitionStyle: 'explicit',
    closingStyle: 'forward-looking',
  },
  // ...
};
```

---

## 5. Article Generation Pipeline

### Phase 1: Outline Creation

**Input**: Topic, style, tone, length preference, optional thesis
**Output**: Structured outline with hook, sections, and conclusion approach

```typescript
interface OutlineRequest {
  topic: string;
  style: StyleProfile;
  tone: ToneType;
  lengthPreference: LengthPreference;
  thesis?: string;
  advancedOptions?: AdvancedOptions;
}

interface GeneratedOutline {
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
```

### Phase 2: Section Expansion

**Input**: Outline, style profile, previously generated sections
**Output**: Full prose for each section, maintaining context

```typescript
interface SectionExpansionRequest {
  outline: GeneratedOutline;
  sectionIndex: number;
  style: StyleProfile;
  previousSections: string[];
  contextWindow: string; // Summary of prior content for coherence
}

interface ExpandedSection {
  content: string;
  wordCount: number;
  transitionSuggestion?: string;
}
```

### Phase 3: Editorial Polish

**Input**: Complete draft article
**Output**: Polished article with improved flow and consistency

```typescript
interface PolishRequest {
  draft: string;
  style: StyleProfile;
  focusAreas: Array<'flow' | 'tone' | 'redundancy' | 'transitions' | 'conclusion'>;
}

interface PolishedArticle {
  content: string;
  wordCount: number;
  changesApplied: string[];
}
```

### Pipeline State Machine

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> GeneratingOutline: Start Generation
    GeneratingOutline --> OutlineReady: Outline Complete
    GeneratingOutline --> Error: API Error
    
    OutlineReady --> ExpandingSections: Continue
    OutlineReady --> Idle: User Cancels
    
    ExpandingSections --> ExpandingSections: Next Section
    ExpandingSections --> DraftComplete: All Sections Done
    ExpandingSections --> Error: API Error
    
    DraftComplete --> Polishing: Auto-polish
    DraftComplete --> Complete: Skip Polish
    
    Polishing --> Complete: Polish Done
    Polishing --> Error: API Error
    
    Complete --> [*]
    Error --> Idle: Reset
```

---

## 6. API Design

### REST Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/logout` | User logout |
| GET | `/api/auth/session` | Get current session |
| GET | `/api/styles` | List available writing styles |
| GET | `/api/styles/:id` | Get specific style details |
| POST | `/api/articles/generate` | Start article generation |
| GET | `/api/articles` | List user articles |
| GET | `/api/articles/:id` | Get specific article |
| PATCH | `/api/articles/:id` | Update article |
| DELETE | `/api/articles/:id` | Delete article |
| POST | `/api/articles/:id/regenerate` | Regenerate article |
| POST | `/api/articles/:id/rewrite-section` | Rewrite specific section |
| POST | `/api/articles/:id/export` | Export article |
| GET | `/api/articles/:id/versions` | Get article version history |
| POST | `/api/articles/:id/versions/:versionId/restore` | Restore version |

### Streaming API

The generation endpoint uses Server-Sent Events for streaming:

```typescript
// POST /api/articles/generate
// Response: text/event-stream

// Event types:
interface StreamEvent {
  type: 'phase' | 'outline' | 'section' | 'polish' | 'complete' | 'error';
  data: {
    phase?: 'outline' | 'expansion' | 'polish';
    content?: string;
    sectionIndex?: number;
    progress?: number;
    articleId?: string;
    error?: string;
  };
}
```

### Request/Response Examples

**Generate Article Request**:
```typescript
POST /api/articles/generate
Content-Type: application/json

{
  "topic": "The rise of urban beekeeping in Brooklyn",
  "styleId": "new-yorker",
  "tone": "narrative",
  "lengthPreference": "medium",
  "thesis": "Urban beekeeping represents a broader cultural shift toward sustainability",
  "advancedOptions": {
    "geographicFocus": "Brooklyn, New York",
    "timePeriod": "2020-present",
    "audienceType": "general"
  }
}
```

**Article Response**:
```typescript
{
  "id": "uuid",
  "title": "The Hive Mind of Brooklyn",
  "topic": "...",
  "style": { ... },
  "outline": { ... },
  "content": "Full article text...",
  "wordCount": 1450,
  "status": "complete",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:32:45Z"
}
```

---

## 7. UI Component Architecture

### Page Structure

```
/                           # Landing page
/login                      # Login page
/register                   # Registration page
/dashboard                  # User dashboard with article list
/create                     # Article creation wizard
/article/[id]               # Article view/edit page
/article/[id]/export        # Export options
/settings                   # User settings
```

### Component Hierarchy

```mermaid
flowchart TB
    subgraph Layout
        Header[Header Component]
        Main[Main Content Area]
        Footer[Footer Component]
    end
    
    subgraph CreatePage [Create Article Page]
        TopicInput[Topic Input]
        StyleSelector[Style Selector]
        ToneSelector[Tone Modifiers]
        LengthSelector[Length Selector]
        AdvancedOptions[Advanced Options Panel]
        GenerateButton[Generate Button]
    end
    
    subgraph ArticlePage [Article Editor Page]
        ArticleHeader[Article Header]
        OutlinePanel[Outline Panel]
        Editor[TipTap Rich Text Editor]
        ControlPanel[Control Panel]
        ExportPanel[Export Panel]
    end
    
    subgraph Shared [Shared Components]
        LoadingState[Generation Progress]
        StylePreview[Style Preview Card]
        ArticleCard[Article Card]
        Modal[Modal Component]
    end
    
    Main --> CreatePage
    Main --> ArticlePage
    CreatePage --> Shared
    ArticlePage --> Shared
```

### Key Components

#### StyleSelector Component
```typescript
interface StyleSelectorProps {
  styles: WritingStyle[];
  selectedStyle: string | null;
  onSelect: (styleId: string) => void;
  showPreview?: boolean;
}
```

#### GenerationProgress Component
```typescript
interface GenerationProgressProps {
  phase: 'outline' | 'expansion' | 'polish';
  currentSection?: number;
  totalSections?: number;
  streamingContent: string;
  onCancel: () => void;
}
```

#### ArticleEditor Component
```typescript
interface ArticleEditorProps {
  article: Article;
  onSave: (content: string) => Promise<void>;
  onRegenerate: () => Promise<void>;
  onRewriteSection: (selection: string) => Promise<void>;
}
```

---

## 8. State Management

### Global State Structure

```typescript
interface AppState {
  // Auth state
  auth: {
    user: User | null;
    isLoading: boolean;
    error: string | null;
  };
  
  // Generation state
  generation: {
    status: 'idle' | 'generating' | 'complete' | 'error';
    phase: 'outline' | 'expansion' | 'polish' | null;
    progress: number;
    currentArticle: Partial<Article> | null;
    streamingContent: string;
    error: string | null;
  };
  
  // Articles state
  articles: {
    items: Article[];
    isLoading: boolean;
    error: string | null;
  };
  
  // UI state
  ui: {
    sidebarOpen: boolean;
    activeModal: string | null;
    theme: 'light' | 'dark' | 'system';
  };
}
```

### Zustand Store Implementation

```typescript
// stores/generation.ts
interface GenerationStore {
  status: GenerationStatus;
  phase: GenerationPhase | null;
  progress: number;
  streamingContent: string;
  outline: GeneratedOutline | null;
  
  // Actions
  startGeneration: (request: GenerationRequest) => Promise<void>;
  cancelGeneration: () => void;
  updateProgress: (phase: GenerationPhase, progress: number) => void;
  appendContent: (content: string) => void;
  setOutline: (outline: GeneratedOutline) => void;
  reset: () => void;
}
```

---

## 9. Export System

### Supported Formats

| Format | Library | Implementation |
|--------|---------|----------------|
| Markdown | Native | Direct text export |
| DOCX | docx | Server-side generation |
| PDF | @react-pdf/renderer | Server-side generation |
| Clipboard | Native | Browser clipboard API |

### Export Flow

```mermaid
flowchart LR
    A[Article Content] --> B{Format?}
    B -->|Markdown| C[Text Processing]
    B -->|DOCX| D[docx Library]
    B -->|PDF| E[React PDF]
    C --> F[Download/Copy]
    D --> G[Generate DOCX]
    E --> H[Generate PDF]
    G --> I[Upload to Blob]
    H --> I
    I --> J[Return Download URL]
```

---

## 10. Project Structure

```
narrativeforge/
├── .env.example                 # Environment variables template
├── .env.local                   # Local environment (gitignored)
├── .eslintrc.json              # ESLint configuration
├── .prettierrc                 # Prettier configuration
├── next.config.js              # Next.js configuration
├── package.json
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
│
├── public/
│   ├── favicon.ico
│   └── images/
│
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Landing page
│   │   ├── globals.css         # Global styles
│   │   │
│   │   ├── (auth)/             # Auth route group
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── register/
│   │   │       └── page.tsx
│   │   │
│   │   ├── (dashboard)/        # Protected route group
│   │   │   ├── layout.tsx      # Dashboard layout with sidebar
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── create/
│   │   │   │   └── page.tsx
│   │   │   ├── article/
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx
│   │   │   │       └── export/
│   │   │   │           └── page.tsx
│   │   │   └── settings/
│   │   │       └── page.tsx
│   │   │
│   │   └── api/                # API Routes
│   │       ├── auth/
│   │       │   ├── register/
│   │       │   │   └── route.ts
│   │       │   ├── login/
│   │       │   │   └── route.ts
│   │       │   └── session/
│   │       │       └── route.ts
│   │       ├── styles/
│   │       │   ├── route.ts
│   │       │   └── [id]/
│   │       │       └── route.ts
│   │       └── articles/
│   │           ├── route.ts
│   │           ├── generate/
│   │           │   └── route.ts
│   │           └── [id]/
│   │               ├── route.ts
│   │               ├── regenerate/
│   │               │   └── route.ts
│   │               ├── rewrite-section/
│   │               │   └── route.ts
│   │               ├── export/
│   │               │   └── route.ts
│   │               └── versions/
│   │                   └── route.ts
│   │
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ...
│   │   │
│   │   ├── layout/
│   │   │   ├── header.tsx
│   │   │   ├── sidebar.tsx
│   │   │   └── footer.tsx
│   │   │
│   │   ├── article/
│   │   │   ├── article-card.tsx
│   │   │   ├── article-editor.tsx
│   │   │   ├── article-preview.tsx
│   │   │   └── generation-progress.tsx
│   │   │
│   │   ├── creation/
│   │   │   ├── topic-input.tsx
│   │   │   ├── style-selector.tsx
│   │   │   ├── tone-selector.tsx
│   │   │   ├── length-selector.tsx
│   │   │   └── advanced-options.tsx
│   │   │
│   │   └── export/
│   │       ├── export-modal.tsx
│   │       └── format-selector.tsx
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts       # Browser client
│   │   │   ├── server.ts       # Server client
│   │   │   └── middleware.ts   # Auth middleware
│   │   │
│   │   ├── openrouter/
│   │   │   ├── client.ts       # OpenRouter client
│   │   │   └── models.ts       # Model configurations
│   │   │
│   │   ├── generation/
│   │   │   ├── pipeline.ts     # Generation pipeline
│   │   │   ├── prompts.ts      # Prompt templates
│   │   │   └── streaming.ts    # Streaming utilities
│   │   │
│   │   ├── export/
│   │   │   ├── markdown.ts
│   │   │   ├── docx.ts
│   │   │   └── pdf.ts
│   │   │
│   │   └── utils/
│   │       ├── cn.ts           # Class name utility
│   │       ├── format.ts       # Formatting utilities
│   │       └── validation.ts   # Input validation
│   │
│   ├── stores/
│   │   ├── auth.ts
│   │   ├── generation.ts
│   │   ├── articles.ts
│   │   └── ui.ts
│   │
│   ├── hooks/
│   │   ├── use-auth.ts
│   │   ├── use-generation.ts
│   │   ├── use-articles.ts
│   │   └── use-debounce.ts
│   │
│   ├── types/
│   │   ├── article.ts
│   │   ├── style.ts
│   │   ├── generation.ts
│   │   └── api.ts
│   │
│   └── data/
│       └── styles/
│           ├── index.ts
│           ├── new-yorker.ts
│           ├── nyt.ts
│           ├── la-times.ts
│           └── boston-globe.ts
│
├── supabase/
│   ├── migrations/
│   │   └── 001_initial_schema.sql
│   └── seed.sql                # Seed data for styles
│
└── tests/
    ├── unit/
    └── e2e/
```

---

## 11. Implementation Phases

### Phase 1: Foundation
**Focus**: Core infrastructure and basic UI

- [ ] Initialize Next.js project with TypeScript
- [ ] Configure Tailwind CSS and shadcn/ui
- [ ] Set up Supabase project and authentication
- [ ] Create database schema and migrations
- [ ] Implement basic authentication flow
- [ ] Create landing page and auth pages
- [ ] Set up protected route middleware

### Phase 2: Style System
**Focus**: Writing styles and prompts

- [ ] Define TypeScript interfaces for style profiles
- [ ] Create 4-5 default style profiles with prompts
- [ ] Build style selector component
- [ ] Implement style preview cards
- [ ] Seed database with initial styles

### Phase 3: Generation Pipeline
**Focus**: Core article generation

- [ ] Set up OpenRouter client integration
- [ ] Implement Phase 1: Outline generation
- [ ] Implement Phase 2: Section expansion
- [ ] Implement Phase 3: Editorial polish
- [ ] Build streaming response handler
- [ ] Create generation progress UI
- [ ] Implement article storage

### Phase 4: Editor Interface
**Focus**: Article editing and refinement

- [ ] Integrate TipTap rich text editor
- [ ] Build article view/edit page
- [ ] Implement section rewrite functionality
- [ ] Add regeneration controls
- [ ] Create article version history
- [ ] Implement auto-save functionality

### Phase 5: Export System
**Focus**: Export and download features

- [ ] Implement Markdown export
- [ ] Implement DOCX export
- [ ] Implement PDF export
- [ ] Add copy to clipboard
- [ ] Build export modal UI

### Phase 6: Polish and Deploy
**Focus**: Final touches and deployment

- [ ] Add loading states and error handling
- [ ] Implement responsive design
- [ ] Add keyboard shortcuts
- [ ] Performance optimization
- [ ] Set up Vercel deployment
- [ ] Configure production environment
- [ ] End-to-end testing

---

## 12. Environment Variables

```env
# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# OpenRouter
OPENROUTER_API_KEY=your-openrouter-key

# Vercel Blob (for exports)
BLOB_READ_WRITE_TOKEN=your-blob-token
```

---

## 13. Performance Considerations

### Target Metrics
| Metric | Target | Strategy |
|--------|--------|----------|
| Outline generation | < 5s | Streaming, optimized prompts |
| Full article | < 20s | Parallel section generation where possible |
| Section rewrite | < 5s | Focused prompts, streaming |
| Page load | < 2s | Next.js optimization, code splitting |

### Optimization Strategies

1. **Streaming Responses**: Use Server-Sent Events for real-time content display
2. **Prompt Optimization**: Keep prompts concise while maintaining quality
3. **Caching**: Cache style profiles and user preferences
4. **Code Splitting**: Lazy load editor and export components
5. **Database Indexing**: Proper indexes on frequently queried fields

---

## 14. Security Considerations

1. **API Key Protection**: All LLM API calls server-side only
2. **Authentication**: Supabase Row Level Security for data isolation
3. **Input Validation**: Sanitize all user inputs
4. **Rate Limiting**: Implement rate limits on generation endpoints
5. **Content Moderation**: Add content filtering for generated articles

---

## 15. Testing Strategy

### Unit Tests
- Style profile validation
- Prompt template generation
- Export formatters
- Utility functions

### Integration Tests
- API route handlers
- Database operations
- Authentication flow

### E2E Tests
- Full generation flow
- Article editing workflow
- Export functionality

---

## 16. Risks and Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| LLM API downtime | High | Medium | Implement fallback models via OpenRouter |
| Generation quality inconsistency | Medium | Medium | Iterative prompt refinement, user feedback |
| Cost overruns from API usage | Medium | Medium | Token tracking, usage limits, caching |
| Style voice drift | Medium | High | Comprehensive style profiles, evaluation testing |
| Slow generation times | Medium | Medium | Streaming UI, progress indicators, optimization |

---

## 17. Future Enhancements Path

After MVP completion, consider:

1. **Style Blending**: Allow mixing multiple styles with percentage weights
2. **Custom Style Training**: Let users define and save custom styles
3. **Citation Mode**: Add fact-checking and source citation
4. **Collaborative Editing**: Real-time collaboration features
5. **Article Series**: Generate connected multi-part articles
6. **Analytics Dashboard**: Track usage, popular styles, word counts
7. **API Access**: Provide API for third-party integrations

---

## Appendix A: Model Recommendations

For OpenRouter, recommended models by use case:

| Use Case | Primary Model | Fallback Model |
|----------|---------------|----------------|
| Outline Generation | Claude 3.5 Sonnet | GPT-4o |
| Section Expansion | Claude 3.5 Sonnet | GPT-4o |
| Editorial Polish | GPT-4o | Claude 3.5 Sonnet |
| Quick Rewrites | GPT-4o-mini | Claude 3.5 Haiku |

---

## Appendix B: Prompt Template Structure

```typescript
const generateOutlinePrompt = (request: OutlineRequest): string => `
You are a senior editor at ${request.style.displayName}. 
Your task is to create an article outline for the following topic.

TOPIC: ${request.topic}
${request.thesis ? `THESIS: ${request.thesis}` : ''}
TARGET LENGTH: ${getLengthRange(request.lengthPreference)} words
TONE: ${request.tone}

STYLE GUIDANCE:
${request.style.systemPrompt}

Create an outline with:
1. A compelling ${request.style.structure.openingStyle} opening
2. 3-5 thematic sections appropriate for the length
3. A ${request.style.structure.closingStyle} conclusion

Format your response as JSON matching this structure:
{
  "suggestedTitle": "...",
  "hook": { "type": "...", "description": "..." },
  "sections": [{ "heading": "...", "purpose": "...", "keyPoints": [...], "estimatedWords": ... }],
  "conclusion": { "approach": "...", "keyTakeaway": "..." }
}
`;
```
