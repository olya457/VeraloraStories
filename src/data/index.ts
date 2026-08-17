import {facts} from './facts';

export {facts} from './facts';
export {landmarks, landmarkThemes} from './landmarks';
export type {Landmark, LandmarkTheme} from './landmarks';
export {quizQuestions} from './quiz';
export type {QuizQuestion} from './quiz';
export {glossary, glossaryCategories} from './glossary';
export type {GlossaryTerm} from './glossary';

export type Fact = (typeof facts)[number];

export const factTopics = [
  'All',
  ...Array.from(new Set(facts.map(f => f.topic))),
] as const;
