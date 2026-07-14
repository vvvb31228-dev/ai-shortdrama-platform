import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, FlatList, StyleSheet, ActivityIndicator,
} from 'react-native';
import { listProjects } from '../services/api';

export default function ProjectsScreen({ navigation }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await listProjects();
      setProjects(res.data || []);
    } catch (e) {}
    setLoading(false);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color="#a78bfa" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📁 我的项目</Text>
      {projects.length === 0 ? (
        <Text style={styles.empty}>暂无项目</Text>
      ) : (
        <FlatList
          data={projects}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardGenre}>{item.genre}</Text>
              <Text style={styles.cardIdea} numberOfLines={2}>{item.idea}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0f', padding: 16, paddingTop: 60 },
  loadingContainer: { flex: 1, backgroundColor: '#0a0a0f', justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#e2e8f0', marginBottom: 16 },
  empty: { color: '#6b7280', textAlign: 'center', marginTop: 60, fontSize: 14 },
  card: {
    backgroundColor: '#12121a',
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1a1a26',
  },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#e2e8f0' },
  cardGenre: { fontSize: 12, color: '#a78bfa', marginTop: 2 },
  cardIdea: { fontSize: 13, color: '#6b7280', marginTop: 6 },
});
