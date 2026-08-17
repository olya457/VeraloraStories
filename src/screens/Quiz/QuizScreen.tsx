import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {
  PageContainer,
  FadeIn,
  InfoCard,
  TagChip,
  PrimaryButton,
  Heading,
  Caption,
} from '../../components';
import {notebookPrompts as quizQuestions} from '../../data/notebookPrompts';
import type {NotebookPrompt as QuizQuestion} from '../../data/notebookPrompts';
import {colors} from '../../theme/colors';
import {
  readNotebookProgress as readQuizProgress,
  recordNotebookRound as recordQuizRound,
  type NotebookProgress as QuizProgress,
} from '../../services/storage/notebookStorage';

const ROUND_SIZE = 8;

function buildRound(): QuizQuestion[] {
  return [...quizQuestions]
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.min(ROUND_SIZE, quizQuestions.length));
}

export function QuizScreen() {
  const [round, setRound] = useState<QuizQuestion[]>(() => buildRound());
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [progress, setProgress] = useState<QuizProgress | null>(null);

  useEffect(() => {
    readQuizProgress().then(setProgress).catch(() => setProgress(null));
  }, []);

  const question = round[step];
  const answered = picked !== null;

  const choose = (index: number) => {
    if (answered) {
      return;
    }
    setPicked(index);
    if (index === question.answer) {
      setScore(current => current + 1);
    }
  };

  const advance = useCallback(async () => {
    if (step < round.length - 1) {
      setStep(step + 1);
      setPicked(null);
    } else {
      setFinished(true);
      const updated = await recordQuizRound(score);
      setProgress(updated);
    }
  }, [round.length, score, step]);

  const restart = () => {
    setRound(buildRound());
    setStep(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  const pct = useMemo(
    () => Math.round(((step + (answered ? 1 : 0)) / round.length) * 100),
    [answered, round.length, step],
  );

  if (finished) {
    const perfect = score === round.length;
    return (
      <PageContainer>
        <Heading>Notebook complete</Heading>
        <FadeIn>
          <InfoCard style={s.resultCard}>
            <Text style={s.resultScore}>
              {score}
              <Text style={s.resultOf}> / {round.length}</Text>
            </Text>
            <Text style={s.resultMsg}>
              {perfect
                ? 'Beautiful recall. You caught every story detail.'
                : score >= round.length / 2
                ? 'Strong reading session. Keep exploring the library.'
                : 'Good start. Read a few stories and try again.'}
            </Text>
          </InfoCard>
          {progress && (
            <View style={s.statsRow}>
              <InfoCard style={s.stat}>
                <Text style={s.statNum}>{progress.bestScore}</Text>
                <Text style={s.statLabel}>Best notebook</Text>
              </InfoCard>
              <InfoCard style={s.stat}>
                <Text style={s.statNum}>{progress.roundsPlayed}</Text>
                <Text style={s.statLabel}>Sessions played</Text>
              </InfoCard>
            </View>
          )}
        </FadeIn>
        <View style={s.action}>
          <PrimaryButton label="Start another notebook" onPress={restart} />
        </View>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <View style={s.headerRow}>
        <View style={s.headerCopy}>
          <Heading>Reader Notebook</Heading>
          <Caption>Quick prompts to revisit what you just read.</Caption>
        </View>
        <View style={s.progressBadge}>
          <Text style={s.progressNum}>
            {step + 1}/{round.length}
          </Text>
        </View>
      </View>

      <View style={s.bar}>
        <View style={[s.barFill, {width: `${pct}%`}]} />
      </View>

      <FadeIn key={question.id}>
        <InfoCard style={s.questionCard}>
          <TagChip>{question.topic}</TagChip>
          <Text style={s.question}>{question.prompt}</Text>
        </InfoCard>

        {question.options.map((option, index) => {
          const isCorrect = index === question.answer;
          const isPicked = index === picked;
          return (
            <Pressable
              key={option}
              onPress={() => choose(index)}
              style={[
                s.option,
                answered && isCorrect && s.optionCorrect,
                answered && isPicked && !isCorrect && s.optionWrong,
              ]}>
              <Text style={s.optionText}>{option}</Text>
              {answered && isCorrect && <Text style={s.tick}>✓</Text>}
              {answered && isPicked && !isCorrect && (
                <Text style={s.cross}>×</Text>
              )}
            </Pressable>
          );
        })}

        {answered && (
          <InfoCard style={s.note}>
            <Text style={s.noteText}>{question.note}</Text>
          </InfoCard>
        )}
      </FadeIn>

      {answered && (
        <View style={s.action}>
          <PrimaryButton
            label={step < round.length - 1 ? 'Next prompt' : 'See notebook'}
            onPress={advance}
          />
        </View>
      )}
    </PageContainer>
  );
}

const s = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerCopy: {flex: 1, minWidth: 0, paddingRight: 10},
  progressBadge: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  progressNum: {color: colors.pink, fontWeight: '800'},
  bar: {
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.surface,
    marginTop: 16,
    overflow: 'hidden',
  },
  barFill: {height: 7, borderRadius: 4, backgroundColor: colors.pink},
  questionCard: {marginTop: 18, marginBottom: 14},
  question: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 20,
    lineHeight: 28,
    marginTop: 14,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 15,
    padding: 16,
    marginBottom: 10,
    backgroundColor: colors.surface,
  },
  optionCorrect: {borderColor: colors.green, backgroundColor: '#1f3b31'},
  optionWrong: {borderColor: colors.red, backgroundColor: '#3d2130'},
  optionText: {color: colors.text, fontSize: 15, flex: 1, paddingRight: 10},
  tick: {color: colors.green, fontSize: 18, fontWeight: '800'},
  cross: {color: colors.red, fontSize: 20, fontWeight: '800'},
  note: {marginTop: 4, backgroundColor: colors.surfaceAlt},
  noteText: {color: colors.text, lineHeight: 21},
  action: {marginTop: 16},
  resultCard: {marginTop: 18, alignItems: 'center', paddingVertical: 30},
  resultScore: {
    color: colors.pink,
    fontFamily: 'Georgia',
    fontSize: 52,
    fontWeight: '800',
  },
  resultOf: {color: colors.muted, fontSize: 26},
  resultMsg: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 21,
    paddingHorizontal: 10,
  },
  statsRow: {flexDirection: 'row', gap: 10, marginTop: 12},
  stat: {flex: 1, alignItems: 'center', paddingVertical: 16},
  statNum: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 24,
    fontWeight: '800',
  },
  statLabel: {color: colors.muted, fontSize: 11, marginTop: 4},
});
