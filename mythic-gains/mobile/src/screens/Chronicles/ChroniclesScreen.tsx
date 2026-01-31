import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export function ChroniclesScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Chronicles</Text>
      <Text style={styles.subtitle}>Your journey through time</Text>
      {Array.from({ length: 25 }, (_, i) => (
        <View key={i} style={styles.entry}>
          <View style={styles.timeline}>
            <View style={styles.dot} />
            {i < 24 && <View style={styles.line} />}
          </View>
          <View style={styles.card}>
            <Text style={styles.date}>Day {25 - i}</Text>
            <Text style={styles.cardTitle}>Chronicle Entry</Text>
            <Text style={styles.cardText}>
              Recorded the epic tale of today's victories and lessons learned on the path to glory.
            </Text>
          </View>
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
  entry: {
    flexDirection: 'row',
  },
  timeline: {
    width: 24,
    alignItems: 'center',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#D4AF37',
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: '#D4AF37',
    opacity: 0.3,
  },
  card: {
    flex: 1,
    backgroundColor: '#252542',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    marginLeft: 12,
  },
  date: {
    fontSize: 12,
    color: '#D4AF37',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  cardText: {
    fontSize: 14,
    color: '#aaa',
    lineHeight: 20,
  },
});
