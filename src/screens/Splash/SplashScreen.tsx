import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Easing,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {libraryArtwork} from '../../assets';
import {colors} from '../../theme/colors';

export function SplashScreen() {
  const markScale = useRef(new Animated.Value(0.48)).current;
  const markOpacity = useRef(new Animated.Value(0)).current;
  const markTranslateX = useRef(new Animated.Value(-84)).current;
  const markTranslateY = useRef(new Animated.Value(118)).current;
  const markRotate = useRef(new Animated.Value(-2.4)).current;
  const haloOpacity = useRef(new Animated.Value(0)).current;
  const haloScale = useRef(new Animated.Value(0.46)).current;
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(markOpacity, {
          toValue: 1,
          duration: 420,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(haloOpacity, {
          toValue: 0.95,
          duration: 620,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(markTranslateX, {
          toValue: 54,
          duration: 780,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.spring(markTranslateY, {
          toValue: -42,
          damping: 12,
          stiffness: 95,
          useNativeDriver: true,
        }),
        Animated.spring(markScale, {
          toValue: 1.12,
          damping: 10,
          stiffness: 90,
          useNativeDriver: true,
        }),
        Animated.timing(markRotate, {
          toValue: 0.5,
          duration: 820,
          easing: Easing.out(Easing.exp),
          useNativeDriver: true,
        }),
        Animated.spring(haloScale, {
          toValue: 1.26,
          damping: 13,
          stiffness: 90,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.spring(markTranslateX, {
          toValue: 0,
          damping: 13,
          stiffness: 120,
          useNativeDriver: true,
        }),
        Animated.spring(markTranslateY, {
          toValue: 0,
          damping: 13,
          stiffness: 128,
          useNativeDriver: true,
        }),
        Animated.spring(markScale, {
          toValue: 1,
          damping: 12,
          stiffness: 122,
          useNativeDriver: true,
        }),
        Animated.timing(markRotate, {
          toValue: 0,
          duration: 320,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(haloOpacity, {
          toValue: 0.42,
          duration: 360,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.spring(haloScale, {
          toValue: 1,
          damping: 15,
          stiffness: 125,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 760,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 760,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [
    haloOpacity,
    haloScale,
    markOpacity,
    markRotate,
    markScale,
    markTranslateX,
    markTranslateY,
    pulse,
  ]);

  const activeDotScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.25],
  });
  const idleBreathScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.028],
  });
  const idleBreathY = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -3],
  });
  const glowPulse = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.34, 0.58],
  });
  const markSpin = markRotate.interpolate({
    inputRange: [-3, 0, 3],
    outputRange: ['-28deg', '0deg', '28deg'],
  });

  return (
    <ImageBackground
      source={libraryArtwork.splash}
      resizeMode="cover"
      style={styles.background}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <Animated.View
          pointerEvents="none"
          style={[
            styles.halo,
            {
              opacity: Animated.multiply(haloOpacity, glowPulse),
              transform: [{scale: haloScale}],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.markWrap,
            {
              opacity: markOpacity,
              transform: [
                {translateX: markTranslateX},
                {translateY: markTranslateY},
                {scale: markScale},
                {scale: idleBreathScale},
                {translateY: idleBreathY},
                {rotate: markSpin},
              ],
            },
          ]}>
          <Image
            source={libraryArtwork.wordmark}
            resizeMode="contain"
            style={styles.mark}
          />
        </Animated.View>

        <View style={styles.loadingBlock}>
          <View style={styles.dots}>
            <View style={[styles.dot, styles.pinkDot]} />
            <Animated.View
              style={[
                styles.dot,
                styles.yellowDot,
                {transform: [{scale: activeDotScale}]},
              ]}
            />
            <View style={[styles.dot, styles.purpleDot]} />
          </View>
          <Text style={styles.caption}>OPENING VERALORA STORIES</Text>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {flex: 1, backgroundColor: colors.background},
  safeArea: {flex: 1, alignItems: 'center'},
  halo: {
    position: 'absolute',
    top: '12.2%',
    width: '92%',
    maxWidth: 380,
    aspectRatio: 1.95,
    borderRadius: 999,
    backgroundColor: 'rgba(243,107,174,0.28)',
    shadowColor: '#ff8ac1',
    shadowOpacity: 0.6,
    shadowRadius: 40,
    shadowOffset: {width: 0, height: 10},
  },
  markWrap: {
    position: 'absolute',
    top: '14.5%',
    width: '84%',
    maxWidth: 330,
    aspectRatio: 292 / 145,
  },
  mark: {width: '100%', height: '100%'},
  loadingBlock: {position: 'absolute', bottom: '4.8%', alignItems: 'center'},
  dots: {flexDirection: 'row', gap: 9, alignItems: 'center'},
  dot: {width: 9, height: 9, borderRadius: 5},
  pinkDot: {backgroundColor: '#ff65b0'},
  yellowDot: {backgroundColor: '#ffd25d'},
  purpleDot: {backgroundColor: '#c596e8'},
  caption: {color: '#d5cad8', fontSize: 13, letterSpacing: 2.2, marginTop: 23},
});
