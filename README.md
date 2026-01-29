# NarrativeForge

A web application that generates long-form articles in the stylistic voices of major publishers such as The New Yorker, The New York Times, Los Angeles Times, and Boston Globe.

## Features

- **Multi-Style Generation**: Choose from 4 distinct writing styles, each with unique voice characteristics
- **Three-Phase Pipeline**: Articles are crafted through outline creation, narrative expansion, and editorial polish
- **Rich Editor**: Edit and refine your articles with a full-featured editor
- **Export Options**: Download articles as Markdown, DOCX, or PDF

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database & Auth**: Supabase (PostgreSQL)
- **LLM Integration**: OpenRouter API
- **State Management**: Zustand

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- OpenRouter API key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/nathanrish/narrativeforge.git
cd narrativeforge
```

2. Install dependencies:
```bash
npm install
```

3. Copy the environment template:
```bash
cp .env.example .env.local
```

4. Configure your environment variables in `.env.local`:
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
OPENROUTER_API_KEY=your-openrouter-key
```

5. Set up the database:
   - Go to your Supabase project dashboard
   - Navigate to SQL Editor
   - Run the migration in `supabase/migrations/001_initial_schema.sql`
   - Run the seed data in `supabase/seed.sql`

6. Start the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Protected dashboard pages
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── layout/           # Layout components
├── data/                  # Static data (style profiles)
├── hooks/                 # Custom React hooks
├── lib/                   # Utility libraries
│   └── supabase/         # Supabase client configuration
├── stores/               # Zustand state stores
└── types/                # TypeScript type definitions
```

## Writing Styles

### The New Yorker
Literary journalism with cultural depth and narrative elegance. Known for immersive storytelling and thoughtful cultural commentary.

### The New York Times
Authoritative reporting with clear thesis and evidence-driven structure. Known for comprehensive coverage and analytical depth.

### Los Angeles Times
Human-centered narratives with regional context and investigative depth. Known for compelling character profiles.

### The Boston Globe
Community-focused journalism that weaves together policy analysis and human stories.

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Database Schema

The application uses the following main tables:
- `profiles` - User profiles (extends Supabase auth)
- `writing_styles` - Writing style configurations
- `articles` - Generated articles
- `article_versions` - Article version history
- `api_usage` - API usage tracking

## License

This project is for creative and entertainment purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
