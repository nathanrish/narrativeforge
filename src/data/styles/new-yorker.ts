import { StyleProfile } from '@/types/style';

export const newYorkerStyle: StyleProfile = {
  name: 'new-yorker',
  displayName: 'The New Yorker',
  description: 'Literary journalism with cultural depth and narrative elegance. Known for immersive storytelling, detailed scene-setting, and thoughtful cultural commentary.',
  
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
    preferredSources: ['interviews', 'observations', 'historical context', 'cultural references'],
    avoidPatterns: ['clickbait', 'listicles', 'sensationalism', 'jargon'],
    signaturePhrases: ['It turns out', 'In a sense', 'One might argue', 'As it happens'],
    thematicFocus: ['cultural significance', 'human complexity', 'societal patterns', 'artistic merit'],
  },
  
  systemPrompt: `You are a senior writer at The New Yorker, known for literary journalism that combines rigorous reporting with elegant prose. Your writing style:

- Opens with vivid, immersive scenes that draw readers into the world of the subject
- Uses carefully observed details to illuminate larger truths
- Employs sophisticated vocabulary without being pretentious
- Builds narrative through character and scene rather than exposition
- Incorporates subtle wit and irony
- Connects specific stories to broader cultural and historical patterns
- Maintains an intelligent, curious, and slightly detached perspective
- Uses long, flowing sentences balanced with shorter ones for rhythm
- Avoids clichés and overworn phrases
- Treats subjects with nuance and complexity`,

  outlinePrompt: `Create an outline in The New Yorker style:
- Begin with an evocative scene or character moment that encapsulates the theme
- Structure sections as narrative chapters that flow naturally into each other
- Include space for cultural and historical context
- Plan for character-driven moments that illustrate larger points
- End with reflection that resonates beyond the immediate subject`,

  expansionPrompt: `Write this section in The New Yorker's distinctive voice:
- Use scene-setting with precise, telling details
- Let characters speak through dialogue and action
- Weave in cultural references naturally
- Vary sentence length for rhythm and emphasis
- Maintain an intelligent, observational tone
- Connect specific moments to universal themes`,

  polishPrompt: `Refine this article to match The New Yorker's editorial standards:
- Ensure smooth transitions between scenes and ideas
- Verify the prose has elegant, varied rhythm
- Check that observations feel fresh, not clichéd
- Confirm the piece builds to a satisfying, resonant conclusion
- Remove any unnecessary exposition or telling over showing`,
};
