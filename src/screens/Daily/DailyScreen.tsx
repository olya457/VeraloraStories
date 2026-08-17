import React, {useEffect, useMemo, useState} from 'react';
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
import {stories as facts} from '../../data/stories';
import {journeys as landmarks} from '../../data/journeys';
import {
  readerNotes as glossary,
  readerNoteCategories as glossaryCategories,
} from '../../data/readerNotes';
import {getStoryScene} from '../../assets';
import {colors} from '../../theme/colors';
import {useReadingShelf as useCollection} from '../../state/ReadingShelfContext';
import {readNotebookProgress as readQuizProgress} from '../../services/storage/notebookStorage';
import type {TabScreenProps} from '../../navigation/types';

function dayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / 86_400_000);
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function DailyScreen({navigation}: TabScreenProps<'ReadingNow'>) {
  const {savedIds, isSaved, toggleSaved} = useCollection();
  const [bestScore, setBestScore] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [noteCategory, setNoteCategory] = useState<string>('All');
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);

  useEffect(() => {
    readQuizProgress()
      .then(p => setBestScore(p.bestScore))
      .catch(() => setBestScore(0));
  }, []);

  const {featuredRead, journeySpotlight, wordBookmark, dateLabel} = useMemo(() => {
    const now = new Date();
    const doy = dayOfYear(now);
    return {
      featuredRead: facts[doy % facts.length],
      journeySpotlight: landmarks[doy % landmarks.length],
      wordBookmark: glossary[doy % glossary.length],
      dateLabel: `${MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`,
    };
  }, []);

  const normalizedSearch = searchText.trim().toLowerCase();
  const readingNotes = useMemo(
    () =>
      glossary.filter(t => {
        const matchesCat = noteCategory === 'All' || t.category === noteCategory;
        const haystack = `${t.term} ${t.definition}`.toLowerCase();
        return matchesCat && haystack.includes(normalizedSearch);
      }),
    [noteCategory, normalizedSearch],
  );

  const savedFacts = savedIds.filter(id => facts.some(f => f.id === id)).length;
  const savedPlaces = savedIds.filter(id =>
    landmarks.some(p => p.id === id),
  ).length;

  return (
    <PageContainer>
      <FadeIn variant="veil">
        <Heading>Reading Now</Heading>
        <Caption>{dateLabel}</Caption>
      </FadeIn>

      <FadeIn delay={60} variant="spiral" distance={26}>
        <InfoCard style={s.factCard}>
          <View style={s.labelRow}>
            <Text style={s.eyebrow}>TONIGHT'S FEATURED READ</Text>
            <TagChip>{featuredRead.topic}</TagChip>
          </View>
          <Text style={s.factTitle}>{featuredRead.title}</Text>
          <Text style={s.factBody}>{featuredRead.body}</Text>
          <View style={s.factActions}>
            <Pressable
              onPress={() => toggleSaved(featuredRead.id)}
              style={[s.saveBtn, isSaved(featuredRead.id) && s.saveBtnActive]}>
              <Text style={s.saveText}>
                {isSaved(featuredRead.id) ? '❤ Saved' : '♡ Save'}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => navigation.navigate('StoryDetail', {id: featuredRead.id})}
              style={s.openBtn}>
              <Text style={s.openText}>Read chapter →</Text>
            </Pressable>
          </View>
        </InfoCard>
      </FadeIn>

      <FadeIn delay={120} variant="float" distance={18}>
        <InfoCard style={s.wordCard}>
          <View style={s.labelRow}>
            <Text style={[s.eyebrow, {color: colors.coral}]}>WORD BOOKMARK</Text>
            <TagChip>{wordBookmark.category}</TagChip>
          </View>
          <Text style={s.wordTerm}>{wordBookmark.term}</Text>
          <Text style={s.wordDef}>{wordBookmark.definition}</Text>
        </InfoCard>
      </FadeIn>

      <FadeIn delay={170} variant="stair" index={0}>
        <Text style={s.section}>Journey spotlight</Text>
        <Pressable
          onPress={() => navigation.navigate('JourneyDetail', {id: journeySpotlight.id})}>
          <InfoCard style={s.placeCard}>
            <Image source={getStoryScene(journeySpotlight.id)} style={s.placeImage} />
            <View style={s.placeBody}>
              <Text style={s.placeTitle}>{journeySpotlight.title}</Text>
              <Text style={s.placeMeta}>
                {journeySpotlight.location} · {journeySpotlight.year}
              </Text>
            </View>
            <Text style={s.chevron}>›</Text>
          </InfoCard>
        </Pressable>
      </FadeIn>

      <FadeIn delay={220} variant="stair" index={1}>
        <View style={s.glossaryHead}>
          <Text style={s.section}>Reading notes</Text>
          <Text style={s.glossaryCount}>{glossary.length} entries</Text>
        </View>
        <TextInput
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search notes and keywords..."
          placeholderTextColor={colors.muted}
          style={s.search}
        />
        <ScrollView
          horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.chips}>
          {glossaryCategories.map(item => (
            <Pressable key={item} onPress={() => setNoteCategory(item)}>
              <TagChip active={noteCategory === item}>{item}</TagChip>
            </Pressable>
          ))}
        </ScrollView>

        {readingNotes.length === 0 && (
          <Text style={s.empty}>No notes match your search.</Text>
        )}

        {readingNotes.map((term, i) => {
          const open = openNoteId === term.id;
          return (
            <FadeIn
              key={term.id}
              delay={260 + i * 45}
              variant="stair"
              index={i}
              distance={14}>
              <Pressable onPress={() => setOpenNoteId(open ? null : term.id)}>
                <InfoCard style={s.termCard}>
                  <View style={s.termRow}>
                    <Text style={s.termName}>{term.term}</Text>
                    <Text style={s.termToggle}>{open ? '−' : '+'}</Text>
                  </View>
                  {open && <Text style={s.termDef}>{term.definition}</Text>}
                </InfoCard>
              </Pressable>
            </FadeIn>
          );
        })}
      </FadeIn>

      <FadeIn delay={290} variant="float" distance={20}>
        <Text style={s.section}>Your reader stats</Text>
        <View style={s.grid}>
          <FadeIn variant="stair" index={0} delay={320} style={s.statWrap}>
            <InfoCard style={s.stat}>
              <Text style={s.statNum}>{savedFacts}</Text>
              <Text style={s.statLabel}>Stories saved</Text>
            </InfoCard>
          </FadeIn>
          <FadeIn variant="stair" index={1} delay={350} style={s.statWrap}>
            <InfoCard style={s.stat}>
              <Text style={[s.statNum, {color: colors.yellow}]}>{savedPlaces}</Text>
              <Text style={s.statLabel}>Journeys saved</Text>
            </InfoCard>
          </FadeIn>
          <FadeIn variant="stair" index={2} delay={380} style={s.statWrap}>
            <InfoCard style={s.stat}>
              <Text style={[s.statNum, {color: colors.green}]}>{bestScore}</Text>
              <Text style={s.statLabel}>Best notebook</Text>
            </InfoCard>
          </FadeIn>
          <FadeIn variant="stair" index={3} delay={410} style={s.statWrap}>
            <InfoCard style={s.stat}>
              <Text style={[s.statNum, {color: colors.purple}]}>
                {glossary.length}
              </Text>
              <Text style={s.statLabel}>Notes to revisit</Text>
            </InfoCard>
          </FadeIn>
        </View>
      </FadeIn>
    </PageContainer>
  );
}

const s = StyleSheet.create({
  factCard: {marginTop: 18, backgroundColor: '#3b2050'},
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eyebrow: {
    color: colors.yellow,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  factTitle: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 21,
    fontWeight: '700',
    marginTop: 14,
  },
  factBody: {color: '#e7d9ec', lineHeight: 22, marginTop: 10},
  factActions: {flexDirection: 'row', gap: 10, marginTop: 16},
  saveBtn: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 13,
    paddingHorizontal: 18,
    paddingVertical: 11,
    backgroundColor: colors.surface,
  },
  saveBtnActive: {backgroundColor: '#6d3054', borderColor: colors.pink},
  saveText: {color: colors.text, fontWeight: '700'},
  openBtn: {justifyContent: 'center', paddingHorizontal: 6},
  openText: {color: colors.coral, fontWeight: '800'},
  wordCard: {marginTop: 12},
  wordTerm: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 12,
  },
  wordDef: {color: colors.muted, lineHeight: 22, marginTop: 8},
  section: {
    fontFamily: 'Georgia',
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
    marginTop: 22,
    marginBottom: 12,
  },
  placeCard: {padding: 12, flexDirection: 'row', alignItems: 'center'},
  placeImage: {width: 72, height: 72, borderRadius: 14},
  placeBody: {flex: 1, marginLeft: 14},
  placeTitle: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontWeight: '700',
    fontSize: 16,
  },
  placeMeta: {color: colors.yellow, fontSize: 12, marginTop: 6},
  chevron: {color: colors.muted, fontSize: 28, paddingHorizontal: 6},
  glossaryHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  glossaryCount: {color: colors.muted, fontSize: 12, marginBottom: 12},
  search: {
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    color: colors.text,
    paddingHorizontal: 15,
    backgroundColor: '#171024',
  },
  chips: {gap: 8, paddingVertical: 12, paddingRight: 18},
  empty: {color: colors.muted, textAlign: 'center', paddingVertical: 20},
  termCard: {paddingVertical: 15, marginBottom: 9},
  termRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  termName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    paddingRight: 10,
  },
  termToggle: {color: colors.pink, fontSize: 22, fontWeight: '700', width: 20, textAlign: 'center'},
  termDef: {color: colors.muted, lineHeight: 21, marginTop: 11},
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
  },
  statWrap: {width: '48.5%'},
  stat: {
    width: '100%',
    minHeight: 118,
    justifyContent: 'center',
    paddingVertical: 18,
  },
  statNum: {
    color: colors.pink,
    fontFamily: 'Georgia',
    fontSize: 26,
    fontWeight: '800',
  },
  statLabel: {color: colors.muted, fontSize: 12, marginTop: 4, lineHeight: 16},
});
