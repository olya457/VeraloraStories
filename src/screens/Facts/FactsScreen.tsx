import React, {useMemo, useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {PageContainer, FadeIn, InfoCard, TagChip, Heading, Caption} from '../../components';
import {getStoryScene} from '../../assets';
import {stories as facts} from '../../data/stories';
import {factTopics} from '../../data';
import {colors} from '../../theme/colors';
import {useReadingShelf as useCollection} from '../../state/ReadingShelfContext';
import type {TabScreenProps} from '../../navigation/types';

export function FactsScreen({navigation}: TabScreenProps<'Library'>) {
  const [searchText, setSearchText] = useState('');
  const [shelfTopic, setShelfTopic] = useState<string>('All');
  const {savedIds} = useCollection();

  const featuredStory = facts[0];
  const normalizedSearch = searchText.trim().toLowerCase();
  const storyEntries = useMemo(
    () =>
      facts.filter(fact => {
        const matchesTopic = shelfTopic === 'All' || fact.topic === shelfTopic;
        const haystack = `${fact.title} ${fact.topic} ${fact.body}`.toLowerCase();
        return matchesTopic && haystack.includes(normalizedSearch);
      }),
    [normalizedSearch, shelfTopic],
  );

  return (
    <PageContainer>
      <FadeIn variant="veil">
        <View style={s.headerRow}>
          <View style={s.headerCopy}>
            <Heading>Veralora Stories</Heading>
            <Caption>A quiet library of short reads, scene notes, and food lore.</Caption>
          </View>
          <View style={s.countBadge}>
            <Text style={s.countNumber}>{facts.length}</Text>
            <Text style={s.countLabel}>stories</Text>
          </View>
        </View>
      </FadeIn>

      <FadeIn delay={60} variant="spiral" distance={28}>
        <Pressable
          onPress={() => navigation.navigate('StoryDetail', {id: featuredStory.id})}
          style={s.heroCard}>
          <Image
            source={getStoryScene('milk-chocolate')}
            style={StyleSheet.absoluteFill}
          />
          <View style={s.heroShade} />
          <TagChip active>Featured chapter</TagChip>
          <View style={s.heroSpacer} />
          <Text style={s.heroTitle}>{featuredStory.title}</Text>
          <Text style={s.heroBody} numberOfLines={2}>
            {featuredStory.body}
          </Text>
        </Pressable>
      </FadeIn>

      <FadeIn delay={120} variant="float">
        <TextInput
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search chapters, themes, or story notes..."
          placeholderTextColor={colors.muted}
          style={s.search}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.chips}>
          {factTopics.map(item => (
            <Pressable key={item} onPress={() => setShelfTopic(item)}>
              <TagChip active={shelfTopic === item}>{item}</TagChip>
            </Pressable>
          ))}
        </ScrollView>
      </FadeIn>

      {storyEntries.length === 0 && (
        <Text style={s.empty}>No stories match this reading shelf.</Text>
      )}

      {storyEntries.map((story, i) => (
        <FadeIn
          key={story.id}
          delay={160 + i * 55}
          variant="stair"
          index={i}
          distance={18}>
          <Pressable
            onPress={() => navigation.navigate('StoryDetail', {id: story.id})}>
            <InfoCard style={s.card}>
              <View style={s.cardTop}>
                <TagChip>{story.topic}</TagChip>
                {savedIds.includes(story.id) && (
                  <Text style={s.savedMark}>❤</Text>
                )}
              </View>
              <Text style={s.title}>{story.title}</Text>
              <Text numberOfLines={3} style={s.body}>
                {story.body}
              </Text>
              <Text style={s.more}>Open chapter →</Text>
            </InfoCard>
          </Pressable>
        </FadeIn>
      ))}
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
  countBadge: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  countNumber: {
    color: colors.pink,
    fontFamily: 'Georgia',
    fontSize: 20,
    fontWeight: '800',
  },
  countLabel: {color: colors.muted, fontSize: 10, letterSpacing: 1},
  heroCard: {
    height: 196,
    borderRadius: 22,
    overflow: 'hidden',
    marginTop: 18,
    padding: 18,
    justifyContent: 'flex-end',
  },
  heroShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(18,5,26,.45)',
  },
  heroSpacer: {flex: 1},
  heroTitle: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 12,
  },
  heroBody: {
    color: '#f2e8f4',
    lineHeight: 21,
    marginTop: 8,
    maxWidth: '90%',
  },
  search: {
    height: 51,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 15,
    color: colors.text,
    paddingHorizontal: 16,
    marginTop: 18,
    backgroundColor: '#171024',
  },
  chips: {gap: 8, paddingVertical: 14, paddingRight: 18},
  empty: {color: colors.muted, textAlign: 'center', paddingVertical: 35},
  card: {marginBottom: 13},
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  savedMark: {color: colors.pink, fontSize: 15},
  title: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 19,
    fontWeight: '700',
    marginTop: 13,
  },
  body: {color: colors.muted, lineHeight: 20, marginTop: 9},
  more: {color: colors.coral, fontWeight: '800', marginTop: 13, fontSize: 13},
});
