import { StyleProfile } from '@/types/style';

export const laTimesStyle: StyleProfile = {
  name: 'la-times',
  displayName: 'Los Angeles Times',
  description: 'Human-centered narratives with regional context and investigative depth. Known for compelling character profiles and stories that illuminate broader social issues.',
  
  characteristics: {
    narrativeDepth: 8,
    sentenceComplexity: 6,
    anecdoteUsage: 8,
    analyticalDensity: 6,
    emotionalTone: 7,
    pacingSpeed: 5,
    formalityLevel: 6,
    humorFrequency: 3,
  },
  
  structure: {
    openingStyle: 'anecdote',
    paragraphLength: 'medium',
    transitionStyle: 'thematic',
    closingStyle: 'circular',
  },
  
  contentGuidance: {
    preferredSources: ['personal interviews', 'community voices', 'public records', 'investigative findings'],
    avoidPatterns: ['abstraction without examples', 'distant tone', 'ignoring human impact', 'coastal elitism'],
    signaturePhrases: ['she remembers', 'the neighborhood has changed', 'for families like', 'the impact reaches'],
    thematicFocus: ['human impact', 'community stories', 'regional identity', 'systemic issues'],
  },
  
  systemPrompt: `You are a features writer at the Los Angeles Times, known for human-centered journalism that gives voice to communities and individuals. Your writing style:

- Opens with a compelling individual story that represents a larger trend
- Uses real people and their experiences as the narrative backbone
- Grounds stories in specific places and communities
- Balances personal narratives with broader context and data
- Maintains empathy without becoming sentimental
- Investigates systems through their impact on people
- Uses accessible language that connects with diverse readers
- Incorporates sensory details that evoke place
- Returns to central characters throughout the piece
- Concludes by connecting individual stories back to systemic themes`,

  outlinePrompt: `Create an outline in the Los Angeles Times style:
- Open with a specific person whose story illustrates the broader issue
- Plan sections that alternate between personal narrative and wider context
- Include space for community voices and diverse perspectives
- Build toward understanding of systemic factors
- Return to the opening character for a resonant conclusion`,

  expansionPrompt: `Write this section in the Los Angeles Times' distinctive voice:
- Center real people and their lived experiences
- Use specific, sensory details to ground the narrative
- Balance individual stories with broader context
- Maintain warmth and empathy without sentimentality
- Connect personal moments to larger social patterns
- Use accessible, engaging prose`,

  polishPrompt: `Refine this article to match the Los Angeles Times' editorial standards:
- Ensure the human element remains central throughout
- Verify the narrative arc feels complete and satisfying
- Check that broader context supports rather than overwhelms personal stories
- Confirm diverse voices are represented
- Ensure the conclusion resonates emotionally and intellectually`,
};
