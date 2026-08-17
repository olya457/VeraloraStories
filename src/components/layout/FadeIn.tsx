import React, {useEffect, useRef} from 'react';
import {Animated, Easing, StyleProp, ViewStyle} from 'react-native';

type RevealVariant = 'rise' | 'stair' | 'spiral' | 'float' | 'veil';

export function FadeIn({
  children,
  delay = 0,
  style,
  variant = 'rise',
  distance = 16,
  index = 0,
}: {
  children: React.ReactNode;
  delay?: number;
  style?: StyleProp<ViewStyle>;
  variant?: RevealVariant;
  distance?: number;
  index?: number;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(distance)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.98)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const stairDirection = index % 2 === 0 ? -1 : 1;

    translateY.setValue(distance);
    translateX.setValue(0);
    scale.setValue(0.98);
    rotate.setValue(0);

    if (variant === 'stair') {
      translateX.setValue(stairDirection * 22);
      translateY.setValue(distance + index * 3);
      scale.setValue(0.965);
    }

    if (variant === 'spiral') {
      translateX.setValue(stairDirection * 38);
      translateY.setValue(distance + 10);
      scale.setValue(0.9);
      rotate.setValue(stairDirection * 1);
    }

    if (variant === 'float') {
      translateY.setValue(distance + 12);
      scale.setValue(0.94);
    }

    if (variant === 'veil') {
      translateY.setValue(8);
      scale.setValue(1.02);
    }

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: variant === 'veil' ? 520 : 430,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        delay,
        damping: variant === 'float' ? 16 : 14,
        stiffness: variant === 'spiral' ? 105 : 135,
        useNativeDriver: true,
      }),
      Animated.spring(translateX, {
        toValue: 0,
        delay,
        damping: 15,
        stiffness: 125,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        delay,
        damping: variant === 'veil' ? 18 : 14,
        stiffness: 115,
        useNativeDriver: true,
      }),
      Animated.timing(rotate, {
        toValue: 0,
        duration: 620,
        delay,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
    ]).start();
  }, [delay, distance, index, opacity, rotate, scale, translateX, translateY, variant]);

  const spin = rotate.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-10deg', '0deg', '10deg'],
  });

  return (
    <Animated.View
      style={[
        style,
        {
          opacity,
          transform: [
            {translateY},
            {translateX},
            {scale},
            {rotate: spin},
          ],
        },
      ]}>
      {children}
    </Animated.View>
  );
}
