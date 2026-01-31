import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export function FeatsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Feats</Text>
      <Text style={styles.subtitle}>Achievements unlocked</Text>
      {Array.from({ length: 18 }, (_, i) => (
        <View key={i} style={styles.card}>
          <View style={styles.badge}>
            <Text style={styles.badgeIcon}>⚔️</Text>
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Feat of Strength #{i + 1}</Text>
            <Text style={styles.cardText}>Unlocked through mighty deeds</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progress, { width: `${Math.min(100, (i + 1) * 10)}%` }]} />
            </View>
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
  card: {
    backgroundColor: '#252542',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#1a1a2e',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  badgeIcon: {
    fontSize: 24,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  cardText: {
    fontSize: 12,
    color: '#aaa',
    marginBottom: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#1a1a2e',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    backgroundColor: '#D4AF37',
    borderRadius: 2,
  },
});
