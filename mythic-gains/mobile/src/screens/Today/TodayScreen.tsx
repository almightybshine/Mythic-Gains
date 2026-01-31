import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export function TodayScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Today</Text>
      <Text style={styles.subtitle}>Your daily mythic journey</Text>
      {Array.from({ length: 20 }, (_, i) => (
        <View key={i} style={styles.card}>
          <Text style={styles.cardTitle}>Workout {i + 1}</Text>
          <Text style={styles.cardText}>Complete your daily quest to earn glory</Text>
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
  card: {
    backgroundColor: '#252542',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#D4AF37',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  cardText: {
    fontSize: 14,
    color: '#aaa',
  },
});
