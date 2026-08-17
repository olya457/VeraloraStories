import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {colors} from '../../theme/colors';

export function Heading({children}: {children: React.ReactNode}) {
  return <Text style={styles.title}>{children}</Text>;
}

export function Caption({children}: {children: React.ReactNode}) {
  return <Text style={styles.caption}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontWeight: '700',
    fontSize: 28,
    lineHeight: 35,
  },
  caption: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6,
  },
});
