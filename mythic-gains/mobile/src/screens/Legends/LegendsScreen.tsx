import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export function LegendsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Legends</Text>
      <Text style={styles.subtitle}>Heroes who achieved greatness</Text>
      {Array.from({ length: 15 }, (_, i) => (
        <View key={i} style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{i + 1}</Text>
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Legend #{i + 1}</Text>
            <Text style={styles.cardText}>Completed 100 mythic challenges</Text>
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
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  cardContent: {
    flex: 1,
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
