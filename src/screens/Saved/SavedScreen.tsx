import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {PageContainer, FadeIn, InfoCard, TagChip, Heading, Caption} from '../../components';
import {stories as facts} from '../../data/stories';
import {journeys as landmarks} from '../../data/journeys';
import {getStoryScene} from '../../assets';
import {useReadingShelf as useCollection} from '../../state/ReadingShelfContext';
import {colors} from '../../theme/colors';
import type {TabScreenProps} from '../../navigation/types';

export function SavedScreen({navigation}: TabScreenProps<'Shelf'>) {
  const {savedIds, toggleSaved} = useCollection();

  const savedStories = facts.filter(f => savedIds.includes(f.id));
  const savedJourneys = landmarks.filter(p => savedIds.includes(p.id));
  const total = savedStories.length + savedJourneys.length;

  return (
    <PageContainer>
      <FadeIn>
        <Heading>Your Shelf</Heading>
        <Caption>{total} item{total === 1 ? '' : 's'} saved for your next reading session.</Caption>
      </FadeIn>

      {total === 0 ? (
        <View style={s.empty}>
          <Text style={s.emptyIcon}>❤</Text>
          <Text style={s.emptyTitle}>Your shelf is empty</Text>
          <Text style={s.emptyText}>
            Save any story or journey card to keep it here.
          </Text>
        </View>
      ) : (
        <>
          {savedJourneys.length > 0 && (
            <Text style={s.section}>Journeys</Text>
          )}
          {savedJourneys.map((place, index) => (
            <FadeIn key={place.id} delay={index * 50}>
              <InfoCard style={s.card}>
                <Pressable
                  style={s.cardContent}
                  onPress={() =>
                    navigation.navigate('JourneyDetail', {id: place.id})
                  }>
                  <Image
                    source={getStoryScene(place.id)}
                    style={s.image}
                  />
                  <View style={s.info}>
                    <Text style={s.title}>{place.title}</Text>
                    <Text style={s.location}>
                      {place.location} · {place.year}
                    </Text>
                    <Text numberOfLines={2} style={s.description}>
                      {place.summary}
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  accessibilityLabel={`Remove ${place.title}`}
                  onPress={() => toggleSaved(place.id)}
                  style={s.remove}>
                  <Text style={s.removeText}>❤</Text>
                </Pressable>
              </InfoCard>
            </FadeIn>
          ))}

          {savedStories.length > 0 && <Text style={s.section}>Stories</Text>}
          {savedStories.map((fact, index) => (
            <FadeIn key={fact.id} delay={index * 50}>
              <InfoCard style={s.card}>
                <Pressable
                  style={s.factContent}
                  onPress={() =>
                    navigation.navigate('StoryDetail', {id: fact.id})
                  }>
                  <View style={s.factTop}>
                    <TagChip>{fact.topic}</TagChip>
                    <Pressable
                      accessibilityLabel={`Remove ${fact.title}`}
                      onPress={() => toggleSaved(fact.id)}
                      hitSlop={8}>
                      <Text style={s.removeText}>❤</Text>
                    </Pressable>
                  </View>
                  <Text style={s.title}>{fact.title}</Text>
                  <Text numberOfLines={2} style={s.description}>
                    {fact.body}
                  </Text>
                </Pressable>
              </InfoCard>
            </FadeIn>
          ))}
        </>
      )}
    </PageContainer>
  );
}

const s = StyleSheet.create({
  section: {
    fontFamily: 'Georgia',
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
    marginTop: 22,
    marginBottom: 12,
  },
  empty: {alignItems: 'center', paddingTop: 80, paddingHorizontal: 30},
  emptyIcon: {fontSize: 46, color: colors.pink},
  emptyTitle: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 21,
    fontWeight: '700',
    marginTop: 16,
  },
  emptyText: {color: colors.muted, textAlign: 'center', marginTop: 10},
  card: {padding: 12, marginBottom: 12},
  cardContent: {flexDirection: 'row', paddingRight: 30},
  image: {width: 76, height: 76, borderRadius: 14},
  info: {flex: 1, marginLeft: 12},
  title: {color: colors.text, fontFamily: 'Georgia', fontWeight: '700', fontSize: 16},
  location: {color: colors.yellow, fontSize: 11, marginTop: 5},
  description: {color: colors.muted, fontSize: 13, lineHeight: 18, marginTop: 7},
  remove: {position: 'absolute', top: 12, right: 12, padding: 7},
  removeText: {color: colors.pink, fontSize: 19},
  factContent: {paddingRight: 4},
  factTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
});
