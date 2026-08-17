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
import {journeys as landmarks, journeyThemes as landmarkThemes} from '../../data/journeys';
import {getStoryScene} from '../../assets';
import {colors} from '../../theme/colors';
import {useReadingShelf as useCollection} from '../../state/ReadingShelfContext';
import type {TabScreenProps} from '../../navigation/types';

export function PlacesScreen({navigation}: TabScreenProps<'Journeys'>) {
  const [searchText, setSearchText] = useState('');
  const [journeyTheme, setJourneyTheme] = useState<string>('All');
  const {isSaved, toggleSaved} = useCollection();

  const featuredJourney = landmarks[0];
  const normalizedSearch = searchText.trim().toLowerCase();
  const journeyCards = useMemo(
    () =>
      landmarks.filter(place => {
        const matchesTheme = journeyTheme === 'All' || place.theme === journeyTheme;
        const haystack =
          `${place.title} ${place.theme} ${place.location} ${place.summary}`.toLowerCase();
        return matchesTheme && haystack.includes(normalizedSearch);
      }),
    [normalizedSearch, journeyTheme],
  );

  return (
    <PageContainer>
      <FadeIn variant="veil">
        <Heading>Story Journeys</Heading>
        <Caption>Illustrated destinations behind the stories on your shelf.</Caption>
      </FadeIn>

      <FadeIn delay={70} variant="spiral" distance={26}>
        <Pressable
          onPress={() =>
            navigation.navigate('JourneyDetail', {id: featuredJourney.id})
          }
          style={s.hero}>
          <Image
            source={getStoryScene(featuredJourney.id)}
            style={StyleSheet.absoluteFill}
          />
          <View style={s.shade} />
          <TagChip active>★ FEATURED JOURNEY</TagChip>
          <View style={s.heroSpacer} />
          <Text style={s.heroTitle}>{featuredJourney.title}</Text>
          <Text style={s.heroSub}>
            {featuredJourney.location} · {featuredJourney.year} →
          </Text>
        </Pressable>
      </FadeIn>

      <FadeIn delay={120} variant="float">
        <TextInput
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search destinations, eras, or story scenes..."
          placeholderTextColor={colors.muted}
          style={s.search}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.chips}>
          {landmarkThemes.map(item => (
            <Pressable key={item} onPress={() => setJourneyTheme(item)}>
              <TagChip active={journeyTheme === item}>{item}</TagChip>
            </Pressable>
          ))}
        </ScrollView>
      </FadeIn>

      {journeyCards.length === 0 && (
        <Text style={s.empty}>No journeys match these filters.</Text>
      )}

      {journeyCards.map((place, i) => (
        <FadeIn
          key={place.id}
          delay={170 + i * 55}
          variant="stair"
          index={i}
          distance={20}>
          <InfoCard style={s.card}>
            <Pressable
              onPress={() =>
                navigation.navigate('JourneyDetail', {id: place.id})
              }>
              <Image source={getStoryScene(place.id)} style={s.image} />
              <View style={s.cardBody}>
                <View style={s.metaRow}>
                  <TagChip>{place.theme}</TagChip>
                  <Text style={s.year}>{place.year}</Text>
                </View>
                <Text style={s.cardTitle}>{place.title}</Text>
                <Text style={s.location}>{place.location}</Text>
                <Text numberOfLines={2} style={s.body}>
                  {place.summary}
                </Text>
              </View>
            </Pressable>
            <Pressable
              accessibilityLabel={`${
                isSaved(place.id) ? 'Remove' : 'Add'
              } ${place.title}`}
              onPress={() => toggleSaved(place.id)}
              style={[s.heart, isSaved(place.id) && s.heartActive]}>
              <Text style={s.heartText}>{isSaved(place.id) ? '❤' : '♡'}</Text>
            </Pressable>
          </InfoCard>
        </FadeIn>
      ))}
    </PageContainer>
  );
}

const s = StyleSheet.create({
  hero: {
    height: 168,
    borderRadius: 20,
    overflow: 'hidden',
    marginTop: 16,
    padding: 15,
  },
  shade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(18,5,26,.42)',
  },
  heroSpacer: {flex: 1},
  heroTitle: {
    color: '#fff',
    fontFamily: 'Georgia',
    fontWeight: '700',
    fontSize: 22,
  },
  heroSub: {color: '#fff', marginTop: 6, fontWeight: '600'},
  search: {
    height: 51,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 15,
    color: colors.text,
    paddingHorizontal: 16,
    marginTop: 16,
    backgroundColor: '#171024',
  },
  chips: {gap: 8, paddingVertical: 14, paddingRight: 18},
  empty: {color: colors.muted, textAlign: 'center', paddingVertical: 35},
  card: {padding: 0, overflow: 'hidden', marginBottom: 14},
  image: {height: 150, width: '100%'},
  cardBody: {padding: 16},
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  year: {color: colors.yellow, fontWeight: '800', fontSize: 13},
  cardTitle: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 12,
  },
  location: {color: colors.yellow, fontWeight: '700', fontSize: 12, marginTop: 6},
  body: {color: colors.muted, lineHeight: 20, marginTop: 9},
  heart: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(36,20,51,.86)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  heartActive: {backgroundColor: '#6d3054', borderColor: colors.pink},
  heartText: {color: colors.pink, fontSize: 19},
});
