import {readJson, writeJson} from './typedStorage';

const QUIZ_KEY = 'veralora-stories:notebook-progress';

export type QuizProgress = {
  bestScore: number;
  roundsPlayed: number;
  correctTotal: number;
};

const EMPTY: QuizProgress = {bestScore: 0, roundsPlayed: 0, correctTotal: 0};

function isQuizProgress(value: unknown): value is QuizProgress {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const v = value as Record<string, unknown>;
  return (
    typeof v.bestScore === 'number' &&
    typeof v.roundsPlayed === 'number' &&
    typeof v.correctTotal === 'number'
  );
}

export function readQuizProgress(): Promise<QuizProgress> {
  return readJson(QUIZ_KEY, EMPTY, isQuizProgress);
}

export async function recordQuizRound(score: number): Promise<QuizProgress> {
  const current = await readQuizProgress();
  const next: QuizProgress = {
    bestScore: Math.max(current.bestScore, score),
    roundsPlayed: current.roundsPlayed + 1,
    correctTotal: current.correctTotal + score,
  };
  await writeJson(QUIZ_KEY, next);
  return next;
}
