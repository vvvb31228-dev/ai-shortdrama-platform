import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, ActivityIndicator, Alert,
} from 'react-native';
import { generateVideo } from '../services/api';

const STYLES = [
  { id: 'Cinematic', label: '电影质感' },
  { id: 'Anime', label: '动漫' },
  { id: 'Comic', label: '漫剧' },
];

export default function CreateScreen({ navigation }) {
  const [idea, setIdea] = useState('');
  const [style, setStyle] = useState('Cinematic');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!idea.trim()) {
      Alert.alert('提示', '请输入创意内容');
      return;
    }
    setLoading(true);
    try {
      const res = await generateVideo({
        idea: idea.trim(),
        style,
        user_requirement: '',
        mode: 'idea2video',
      });
      navigation.navigate('Player', { jobId: res.data.job_id });
    } catch (err) {
      Alert.alert('错误', err.message || '生成失败');
    }
    setLoading(false);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎬 AI短剧漫剧</Text>
        <Text style={styles.subtitle}>创意一键变成视频</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>输入创意 / 小说内容</Text>
        <TextInput
          style={styles.textInput}
          multiline
          numberOfLines={6}
          placeholder="描述你的短剧创意..."
          placeholderTextColor="#4b5563"
          value={idea}
          onChangeText={setIdea}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>选择风格</Text>
        <View style={styles.styleRow}>
          {STYLES.map(s => (
            <TouchableOpacity
              key={s.id}
              style={[styles.styleBtn, style === s.id && styles.styleBtnActive]}
              onPress={() => setStyle(s.id)}
            >
              <Text style={[styles.styleText, style === s.id && styles.styleTextActive]}>
                {s.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity
        style={[styles.generateBtn, loading && styles.generateBtnDisabled]}
        onPress={handleGenerate}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.generateBtnText}>✨ 开始创作</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0f', padding: 16 },
  header: { paddingVertical: 24, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#e2e8f0' },
  subtitle: { fontSize: 13, color: '#6b7280', marginTop: 4 },
  card: {
    backgroundColor: '#12121a',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#1a1a26',
  },
  label: { fontSize: 13, fontWeight: '600', color: '#9ca3af', marginBottom: 8 },
  textInput: {
    backgroundColor: '#0a0a0f',
    borderRadius: 10,
    padding: 12,
    color: '#e2e8f0',
    fontSize: 14,
    minHeight: 120,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#22223a',
  },
  styleRow: { flexDirection: 'row', gap: 8 },
  styleBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#0a0a0f',
    borderWidth: 1,
    borderColor: '#1a1a26',
  },
  styleBtnActive: { backgroundColor: 'rgba(124, 58, 237, 0.15)', borderColor: 'rgba(124, 58, 237, 0.4)' },
  styleText: { color: '#6b7280', fontSize: 13 },
  styleTextActive: { color: '#a78bfa' },
  generateBtn: {
    backgroundColor: '#7c3aed',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  generateBtnDisabled: { opacity: 0.5 },
  generateBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
