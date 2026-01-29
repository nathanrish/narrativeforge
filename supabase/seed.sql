-- Seed data for NarrativeForge writing styles
-- Run this after the initial migration

INSERT INTO public.writing_styles (name, display_name, description, style_profile, is_active)
VALUES 
(
    'new-yorker',
    'The New Yorker',
    'Literary journalism with cultural depth and narrative elegance. Known for immersive storytelling, detailed scene-setting, and thoughtful cultural commentary.',
    '{
        "characteristics": {
            "narrativeDepth": 9,
            "sentenceComplexity": 8,
            "anecdoteUsage": 9,
            "analyticalDensity": 6,
            "emotionalTone": 7,
            "pacingSpeed": 4,
            "formalityLevel": 7,
            "humorFrequency": 6
        },
        "structure": {
            "openingStyle": "scene",
            "paragraphLength": "varied",
            "transitionStyle": "seamless",
            "closingStyle": "reflective"
        }
    }'::jsonb,
    true
),
(
    'nyt',
    'The New York Times',
    'Authoritative reporting with clear thesis and evidence-driven structure. Known for comprehensive coverage, expert sourcing, and analytical depth.',
    '{
        "characteristics": {
            "narrativeDepth": 6,
            "sentenceComplexity": 6,
            "anecdoteUsage": 5,
            "analyticalDensity": 8,
            "emotionalTone": 4,
            "pacingSpeed": 6,
            "formalityLevel": 8,
            "humorFrequency": 2
        },
        "structure": {
            "openingStyle": "thesis",
            "paragraphLength": "medium",
            "transitionStyle": "explicit",
            "closingStyle": "forward-looking"
        }
    }'::jsonb,
    true
),
(
    'la-times',
    'Los Angeles Times',
    'Human-centered narratives with regional context and investigative depth. Known for compelling character profiles and stories that illuminate broader social issues.',
    '{
        "characteristics": {
            "narrativeDepth": 8,
            "sentenceComplexity": 6,
            "anecdoteUsage": 8,
            "analyticalDensity": 6,
            "emotionalTone": 7,
            "pacingSpeed": 5,
            "formalityLevel": 6,
            "humorFrequency": 3
        },
        "structure": {
            "openingStyle": "anecdote",
            "paragraphLength": "medium",
            "transitionStyle": "thematic",
            "closingStyle": "circular"
        }
    }'::jsonb,
    true
),
(
    'boston-globe',
    'The Boston Globe',
    'Community-focused journalism that weaves together policy analysis and human stories. Known for investigative depth and civic-minded reporting.',
    '{
        "characteristics": {
            "narrativeDepth": 7,
            "sentenceComplexity": 6,
            "anecdoteUsage": 7,
            "analyticalDensity": 7,
            "emotionalTone": 5,
            "pacingSpeed": 5,
            "formalityLevel": 7,
            "humorFrequency": 2
        },
        "structure": {
            "openingStyle": "anecdote",
            "paragraphLength": "medium",
            "transitionStyle": "explicit",
            "closingStyle": "call-to-action"
        }
    }'::jsonb,
    true
)
ON CONFLICT (name) DO UPDATE SET
    display_name = EXCLUDED.display_name,
    description = EXCLUDED.description,
    style_profile = EXCLUDED.style_profile,
    is_active = EXCLUDED.is_active;
