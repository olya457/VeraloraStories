import type {ImageSourcePropType} from 'react-native';

export const storyArtwork = {
  brand: {
    openingBackdrop: require('./fv-splash-backdrop.png'),
    titleMark: require('./fv-wordmark.png'),
  },
  onboarding: {
    collectionView: require('./onboarding-landmarks.png'),
    readerView: require('./onboarding-library.png'),
    dailyShelf: require('./onboarding-daily.png'),
  },
  storyScenes: {
    'cafe-central': require('./lm-cafe-central.png'),
    'sacher-torte': require('./lm-sacher-torte.png'),
    'caffe-florian': require('./lm-caffe-florian.png'),
    'conching-breakthrough': require('./lm-conching-breakthrough.png'),
    'milk-chocolate': require('./lm-milk-chocolate.png'),
    'moka-express': require('./lm-moka-express.png'),
    'la-pavoni': require('./lm-la-pavoni.png'),
    'palmer-house-brownie': require('./lm-palmer-house-brownie.png'),
    'bournville-village': require('./lm-bournville-village.png'),
    'maison-cailler': require('./lm-maison-cailler.png'),
    'first-gianduiotto': require('./lm-first-gianduiotto.png'),
    'first-nutella-jar': require('./lm-first-nutella-jar.png'),
    'chocolate-secret-note': require('./lm-chocolate-secret-note.png'),
    'pasteis-de-belem': require('./lm-pasteis-de-belem.png'),
    'belgian-praline': require('./lm-belgian-praline.png'),
    'triangular-toblerone': require('./lm-triangular-toblerone.png'),
    'hersheys-milk-bar': require('./lm-hersheys-milk-bar.png'),
    'paper-coffee-filter': require('./lm-paper-coffee-filter.png'),
    'boston-cream-pie': require('./lm-boston-cream-pie.png'),
    'bananas-foster': require('./lm-bananas-foster.png'),
    'trinity-burnt-cream': require('./lm-trinity-burnt-cream.png'),
    'toll-house-cookie': require('./lm-toll-house-cookie.png'),
    'frozen-pop': require('./lm-frozen-pop.png'),
  } satisfies Record<string, ImageSourcePropType>,
} as const;

export function getStoryScene(id: string): ImageSourcePropType {
  const gallery: Record<string, ImageSourcePropType> = storyArtwork.storyScenes;
  return gallery[id] ?? storyArtwork.storyScenes['milk-chocolate'];
}
