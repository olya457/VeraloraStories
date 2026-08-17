import React from 'react';
import {Image, Pressable, Share, StyleSheet, Text, View} from 'react-native';
import {
  PageContainer,
  FadeIn,
  InfoCard,
  TagChip,
  PrimaryButton,
  Heading,
} from '../../components';
import {journeys as landmarks} from '../../data/journeys';
import {getStoryScene} from '../../assets';
import {useReadingShelf as useCollection} from '../../state/ReadingShelfContext';
import {colors} from '../../theme/colors';
import type {RootStackScreenProps} from '../../navigation/types';

export function PlaceDetailScreen({
  route,
  navigation,
}: RootStackScreenProps<'JourneyDetail'>) {
  const journey = landmarks.find(p => p.id === route.params.id) ?? landmarks[0];
  const {isSaved, toggleSaved} = useCollection();
  const saved = isSaved(journey.id);

  return (
    <PageContainer>
      <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
        <TagChip>‹ Journeys</TagChip>
      </Pressable>

      <FadeIn>
        <View>
          <Image source={getStoryScene(journey.id)} style={s.image} />
          <Pressable
            onPress={() => toggleSaved(journey.id)}
            style={[s.heart, saved && s.heartActive]}>
            <Text style={s.heartIcon}>{saved ? '❤' : '♡'}</Text>
            <Text style={s.heartLabel}>{saved ? 'Saved' : 'Save'}</Text>
          </Pressable>
        </View>

        <View style={s.metaRow}>
          <TagChip>{journey.theme}</TagChip>
          <Text style={s.year}>Since {journey.year}</Text>
        </View>
        <Heading>{journey.title}</Heading>
        <Text style={s.location}>{journey.location}</Text>
        <Text style={s.summary}>{journey.summary}</Text>
      </FadeIn>

      <FadeIn delay={90}>
        <InfoCard style={s.box}>
          <Text style={s.label}>SCENE SETTING</Text>
          <Text style={s.body}>{journey.address}</Text>
        </InfoCard>
        <InfoCard>
          <Text style={[s.label, {color: colors.coral}]}>WHY READERS RETURN</Text>
          <Text style={s.body}>{journey.legacy}</Text>
        </InfoCard>
      </FadeIn>

      <View style={s.shareAction}>
        <PrimaryButton
          label="Share this journey"
          onPress={() =>
            Share.share({
              message: `${journey.title} — ${journey.location} (${journey.year})\n${journey.summary}`,
            })
          }
        />
      </View>
    </PageContainer>
  );
}

const s = StyleSheet.create({
  image: {height: 200, width: '100%', borderRadius: 22, marginVertical: 16},
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  year: {color: colors.yellow, fontWeight: '800'},
  location: {color: colors.yellow, fontWeight: '700', marginVertical: 10},
  summary: {color: colors.muted, lineHeight: 22, marginTop: 4},
  box: {marginTop: 22, marginBottom: 10},
  label: {
    color: colors.purple,
    fontSize: 11,
    letterSpacing: 1.5,
    fontWeight: '800',
  },
  body: {color: colors.muted, lineHeight: 22, marginTop: 10},
  heart: {
    position: 'absolute',
    top: 28,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 9,
    backgroundColor: 'rgba(36,20,51,.9)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  heartActive: {backgroundColor: '#6d3054', borderColor: colors.pink},
  heartIcon: {color: colors.pink, fontSize: 16},
  heartLabel: {color: colors.text, fontWeight: '700', fontSize: 12},
  shareAction: {marginTop: 18},
});
