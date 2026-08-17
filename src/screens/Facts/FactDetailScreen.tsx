import React from 'react';
import {Pressable, Share, StyleSheet, Text, View} from 'react-native';
import {
  PageContainer,
  FadeIn,
  InfoCard,
  TagChip,
  PrimaryButton,
  Heading,
} from '../../components';
import {stories as facts} from '../../data/stories';
import {colors} from '../../theme/colors';
import {useReadingShelf as useCollection} from '../../state/ReadingShelfContext';
import type {RootStackScreenProps} from '../../navigation/types';

export function FactDetailScreen({
  route,
  navigation,
}: RootStackScreenProps<'StoryDetail'>) {
  const story = facts.find(f => f.id === route.params.id) ?? facts[0];
  const {isSaved, toggleSaved} = useCollection();
  const saved = isSaved(story.id);

  return (
    <PageContainer>
      <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
        <TagChip>‹ Library</TagChip>
      </Pressable>

      <FadeIn>
        <View style={s.topRow}>
          <TagChip>{story.topic}</TagChip>
        </View>
        <Heading>{story.title}</Heading>

        <InfoCard style={s.bodyCard}>
          <Text style={s.body}>{story.body}</Text>
        </InfoCard>

        <InfoCard style={s.sourceCard}>
          <Text style={s.sourceLabel}>READER NOTE</Text>
          <Text style={s.source}>{story.source}</Text>
        </InfoCard>
      </FadeIn>

      <Pressable
        onPress={() => toggleSaved(story.id)}
        style={[s.saveBtn, saved && s.saveBtnActive]}>
        <Text style={[s.saveText, saved && s.saveTextActive]}>
          {saved ? '❤  Saved to shelf' : '♡  Save this chapter'}
        </Text>
      </Pressable>

      <View style={s.shareAction}>
        <PrimaryButton
          label="Share this story"
          onPress={() =>
            Share.share({message: `${story.title}\n\n${story.body}`})
          }
        />
      </View>
    </PageContainer>
  );
}

const s = StyleSheet.create({
  topRow: {marginTop: 16, marginBottom: 8},
  bodyCard: {marginTop: 18},
  body: {color: colors.text, fontSize: 16, lineHeight: 25},
  sourceCard: {marginTop: 12},
  sourceLabel: {
    color: colors.purple,
    fontSize: 11,
    letterSpacing: 1.5,
    fontWeight: '800',
  },
  source: {color: colors.muted, marginTop: 6, fontSize: 14},
  saveBtn: {
    marginTop: 18,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  saveBtnActive: {backgroundColor: '#6d3054', borderColor: colors.pink},
  saveText: {color: colors.text, fontWeight: '700'},
  saveTextActive: {color: colors.text},
  shareAction: {marginTop: 12},
});
