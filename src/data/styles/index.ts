import { newYorkerStyle } from './new-yorker';
import { nytStyle } from './nyt';
import { laTimesStyle } from './la-times';
import { bostonGlobeStyle } from './boston-globe';
import { StyleProfile } from '@/types/style';

export const styles: StyleProfile[] = [
  newYorkerStyle,
  nytStyle,
  laTimesStyle,
  bostonGlobeStyle,
];

export const styleMap: Record<string, StyleProfile> = {
  'new-yorker': newYorkerStyle,
  'nyt': nytStyle,
  'la-times': laTimesStyle,
  'boston-globe': bostonGlobeStyle,
};

export function getStyleByName(name: string): StyleProfile | undefined {
  return styleMap[name];
}

export { newYorkerStyle, nytStyle, laTimesStyle, bostonGlobeStyle };
