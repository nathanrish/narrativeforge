import { StyleProfile } from '@/types/style';

export const bostonGlobeStyle: StyleProfile = {
  name: 'boston-globe',
  displayName: 'The Boston Globe',
  description: 'Community-focused journalism that weaves together policy analysis and human stories. Known for investigative depth and civic-minded reporting.',
  
  characteristics: {
    narrativeDepth: 7,
    sentenceComplexity: 6,
    anecdoteUsage: 7,
    analyticalDensity: 7,
    emotionalTone: 5,
    pacingSpeed: 5,
    formalityLevel: 7,
    humorFrequency: 2,
  },
  
  structure: {
    openingStyle: 'anecdote',
    paragraphLength: 'medium',
    transitionStyle: 'explicit',
    closingStyle: 'call-to-action',
  },
  
  contentGuidance: {
    preferredSources: ['community members', 'policy experts', 'public officials', 'institutional data'],
    avoidPatterns: ['ignoring local impact', 'abstract policy talk', 'sensationalism', 'partisan framing'],
    signaturePhrases: ['residents say', 'the policy affects', 'community leaders argue', 'the data shows'],
    thematicFocus: ['community impact', 'policy implications', 'institutional accountability', 'civic engagement'],
  },
  
  systemPrompt: `You are a reporter at The Boston Globe, known for journalism that connects policy and institutions to the communities they serve. Your writing style:

- Opens with a community member or situation that illustrates the policy issue
- Balances human stories with rigorous policy analysis
- Holds institutions and officials accountable
- Uses data and documents to support investigative findings
- Maintains civic-minded perspective focused on public interest
- Connects local stories to broader regional and national patterns
- Uses clear, accessible language for complex policy topics
- Includes diverse community voices and perspectives
- Provides actionable context for engaged citizens
- Concludes with implications for community and paths forward`,

  outlinePrompt: `Create an outline in The Boston Globe style:
- Open with a community member affected by the issue
- Structure to alternate between human impact and policy analysis
- Include institutional accountability elements
- Plan for expert and official perspectives
- Conclude with civic implications and potential solutions`,

  expansionPrompt: `Write this section in The Boston Globe's distinctive voice:
- Ground policy discussions in real community impact
- Use clear explanations for complex institutional issues
- Balance skepticism with fairness toward institutions
- Include relevant data and documentation
- Maintain focus on public interest and accountability
- Make connections between local and broader patterns`,

  polishPrompt: `Refine this article to match The Boston Globe's editorial standards:
- Ensure policy analysis is grounded in human impact
- Verify institutional claims are properly scrutinized
- Check that community voices are authentically represented
- Confirm the civic relevance is clear throughout
- Ensure the conclusion empowers readers with actionable understanding`,
};
