import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export function StoryScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Story</Text>
      <Text style={styles.subtitle}>The epic saga unfolds</Text>

      <View style={styles.chapter}>
        <Text style={styles.chapterNumber}>Chapter I</Text>
        <Text style={styles.chapterTitle}>The Beginning</Text>
        <Text style={styles.paragraph}>
          In the realm of iron and sweat, a new hero emerges. The path to becoming a legend
          is paved with dedication, discipline, and unwavering determination.
        </Text>
      </View>

      {Array.from({ length: 12 }, (_, i) => (
        <View key={i} style={styles.chapter}>
          <Text style={styles.chapterNumber}>Chapter {i + 2}</Text>
          <Text style={styles.chapterTitle}>The Trial of {['Strength', 'Endurance', 'Will', 'Spirit', 'Power', 'Wisdom', 'Courage', 'Honor', 'Glory', 'Legend', 'Myth', 'Eternity'][i]}</Text>
          <Text style={styles.paragraph}>
            The hero faces new challenges that test their resolve. Each rep, each set,
            each drop of sweat brings them closer to their mythic destiny. The iron
            temple awaits those brave enough to enter.
          </Text>
          <View style={styles.divider} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  content: {
    padding: 16,
    paddingBottom: 100,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    marginBottom: 24,
  },
  chapter: {
    marginBottom: 24,
  },
  chapterNumber: {
    fontSize: 12,
    color: '#D4AF37',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  chapterTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 16,
    color: '#ccc',
    lineHeight: 26,
  },
  divider: {
    height: 1,
    backgroundColor: '#D4AF37',
    opacity: 0.2,
    marginTop: 24,
  },
});
