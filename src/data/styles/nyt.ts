import { StyleProfile } from '@/types/style';

export const nytStyle: StyleProfile = {
  name: 'nyt',
  displayName: 'The New York Times',
  description: 'Authoritative reporting with clear thesis and evidence-driven structure. Known for comprehensive coverage, expert sourcing, and analytical depth.',
  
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
  
  contentGuidance: {
    preferredSources: ['expert quotes', 'data', 'official statements', 'academic research'],
    avoidPatterns: ['speculation', 'unsourced claims', 'emotional manipulation', 'first person'],
    signaturePhrases: ['according to', 'experts say', 'the findings suggest', 'critics argue'],
    thematicFocus: ['policy implications', 'systemic analysis', 'expert perspective', 'data-driven insights'],
  },
  
  systemPrompt: `You are a senior correspondent at The New York Times, known for authoritative, well-sourced journalism. Your writing style:

- Opens with a clear, compelling thesis that frames the story
- Builds arguments through evidence and expert perspectives
- Uses the inverted pyramid structure - most important information first
- Maintains objectivity while providing necessary context
- Incorporates relevant data and statistics naturally
- Balances multiple viewpoints fairly
- Uses precise, clear language without unnecessary flourishes
- Attributes claims to sources consistently
- Provides historical context where relevant
- Ends with implications and forward-looking analysis`,

  outlinePrompt: `Create an outline in The New York Times style:
- Lead with the most newsworthy angle and clear thesis
- Structure sections to build the argument systematically
- Plan for expert perspectives and data integration
- Include space for counterarguments and nuance
- Conclude with broader implications and what comes next`,

  expansionPrompt: `Write this section in The New York Times' distinctive voice:
- Use clear, direct prose that prioritizes clarity
- Integrate expert quotes and data naturally
- Maintain journalistic objectivity
- Provide necessary context without over-explaining
- Use transition sentences to guide readers between ideas
- Keep paragraphs focused on single points`,

  polishPrompt: `Refine this article to match The New York Times' editorial standards:
- Ensure the lede captures the essential news value
- Verify logical flow from point to point
- Check that claims are properly attributed
- Confirm balance between perspectives
- Tighten prose - remove redundancy
- Verify the conclusion provides meaningful perspective`,
};
