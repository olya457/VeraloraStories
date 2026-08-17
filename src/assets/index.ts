import {storyArtwork} from './registry';

export const libraryArtwork = {
  splash: storyArtwork.brand.openingBackdrop,
  wordmark: storyArtwork.brand.titleMark,
  introCollection: storyArtwork.onboarding.collectionView,
  introReader: storyArtwork.onboarding.readerView,
  introDailyShelf: storyArtwork.onboarding.dailyShelf,
};

export {storyArtwork, getStoryScene} from './registry';
