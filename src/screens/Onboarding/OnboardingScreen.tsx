import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  Easing,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {SafeAreaView} from 'react-native-safe-area-context';
import {libraryArtwork} from '../../assets';
import {colors} from '../../theme/colors';
import {markOnboardingCompleted} from '../../services/storage/onboardingStorage';
import type {RootStackScreenProps} from '../../navigation/types';

const pages = [
  {
    image: libraryArtwork.introCollection,
    emoji: '📚',
    title: 'Build a pocket story library',
    body: 'Browse short illustrated stories inspired by cafes, kitchens, desserts, and food traditions from around the world.',
  },
  {
    image: libraryArtwork.introReader,
    emoji: '📖',
    title: 'Read in calm, chapter-sized moments',
    body: 'Each entry is structured like a mini chapter, with a scene, a story summary, and memorable notes instead of noisy feed-style cards.',
  },
  {
    image: libraryArtwork.introDailyShelf,
    emoji: '🌙',
    title: 'Return for a daily reading ritual',
    body: 'Open tonight’s featured read, revisit saved chapters on your shelf, and keep a quiet notebook of what you want to explore next.',
  },
];

export function OnboardingScreen({navigation}: RootStackScreenProps<'Onboarding'>) {
  const [index, setIndex] = useState(0);
  const {width, height} = useWindowDimensions();
  const compact = width <= 360 || height <= 700;
  const cardOpacity = useRef(new Animated.Value(1)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const dotsLift = useRef(new Animated.Value(0)).current;
  const page = pages[index];

  useEffect(() => {
    const direction = index % 2 === 0 ? 1 : -1;
    cardOpacity.setValue(0);
    translateX.setValue(direction * 34);
    translateY.setValue(28);
    rotate.setValue(direction);
    dotsLift.setValue(8);
    Animated.parallel([
      Animated.timing(cardOpacity, {
        toValue: 1,
        duration: 430,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(translateX, {
        toValue: 0,
        damping: 15,
        stiffness: 120,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        damping: 16,
        stiffness: 130,
        useNativeDriver: true,
      }),
      Animated.timing(rotate, {
        toValue: 0,
        duration: 620,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
      Animated.spring(dotsLift, {
        toValue: 0,
        damping: 14,
        stiffness: 150,
        useNativeDriver: true,
      }),
    ]).start();
  }, [cardOpacity, dotsLift, index, rotate, translateX, translateY]);

  const swirl = rotate.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-9deg', '0deg', '9deg'],
  });

  const finish = async () => {
    try {
      await markOnboardingCompleted();
    } catch (error) {
      console.warn('Unable to save onboarding state', error);
    }
    navigation.replace('Tabs', {screen: 'Library'});
  };

  const next = () => {
    if (index < pages.length - 1) {
      setIndex(index + 1);
    } else {
      finish();
    }
  };

  return (
    <ImageBackground source={page.image} style={s.bg}>
      <LinearGradient
        colors={['transparent', 'rgba(17,6,28,.30)', colors.background]}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={s.safe}>
        <Pressable onPress={finish} hitSlop={12}>
          <Text style={s.skip}>Skip</Text>
        </Pressable>
        <Animated.View
          style={[
            s.bottom,
            compact && s.compactBottom,
            {
              opacity: cardOpacity,
              transform: [{translateX}, {translateY}, {rotate: swirl}],
            },
          ]}>
          <Text style={[s.emoji, compact && s.compactEmoji]}>{page.emoji}</Text>
          <Text numberOfLines={2} adjustsFontSizeToFit style={s.title}>
            {page.title}
          </Text>
          <Text style={s.body}>{page.body}</Text>

          <Animated.View style={[s.dots, {transform: [{translateY: dotsLift}]}]}>
            {pages.map((_, i) => (
              <View key={i} style={[s.dot, i === index && s.dotActive]} />
            ))}
          </Animated.View>

          <Pressable onPress={next} style={s.cta}>
            <LinearGradient
              colors={[colors.pink, colors.coral]}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              style={s.ctaBg}>
              <Text style={s.ctaLabel}>
                {index === pages.length - 1 ? 'Open the library' : 'Next'}
              </Text>
            </LinearGradient>
          </Pressable>
        </Animated.View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const s = StyleSheet.create({
  bg: {flex: 1, backgroundColor: colors.background},
  safe: {flex: 1, justifyContent: 'space-between', padding: 22},
  skip: {
    alignSelf: 'flex-end',
    color: colors.text,
    fontWeight: '700',
    opacity: 0.85,
    paddingVertical: 4,
  },
  bottom: {paddingBottom: 8},
  compactBottom: {paddingBottom: 2},
  emoji: {fontSize: 42, marginBottom: 12},
  compactEmoji: {fontSize: 32, marginBottom: 8},
  title: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontWeight: '700',
    fontSize: 30,
    lineHeight: 37,
  },
  body: {color: '#e7d9ec', fontSize: 15, lineHeight: 23, marginTop: 12},
  dots: {flexDirection: 'row', gap: 8, marginTop: 22},
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,.32)',
  },
  dotActive: {backgroundColor: colors.pink, width: 22},
  cta: {marginTop: 22},
  ctaBg: {
    minHeight: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaLabel: {color: '#261126', fontWeight: '800', fontSize: 16},
});
