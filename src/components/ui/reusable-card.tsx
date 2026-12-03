import type { PropsWithChildren, ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

type ReusableCardProps = PropsWithChildren & {
  title: string;
  subtitle?: string;
  accentColor?: string;
  action?: ReactNode;
};

export function ReusableCard({
  title,
  subtitle,
  accentColor = '#b4512c',
  action,
  children,
}: ReusableCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.accent, { backgroundColor: accentColor }]} />
        <View style={styles.headerTextWrap}>
          <ThemedText type="smallBold">{title}</ThemedText>
          {!!subtitle && <ThemedText themeColor="textSecondary">{subtitle}</ThemedText>}
        </View>
        {action}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#fffdf8',
    borderColor: '#e5dfd2',
    borderWidth: 1,
    borderRadius: 12,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  accent: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  headerTextWrap: {
    flex: 1,
    gap: 2,
  },
});
