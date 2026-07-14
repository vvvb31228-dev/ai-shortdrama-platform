import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ActivityIndicator,
} from 'react-native';
import Video from 'react-native-video';
import { getJobStatus } from '../services/api';

export default function PlayerScreen({ route, navigation }) {
  const { jobId } = route.params;
  const [status, setStatus] = useState(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await getJobStatus(jobId);
        setStatus(res.data);
        if (res.data.status === 'completed' || res.data.status === 'failed') {
          clearInterval(interval);
        }
      } catch (e) {}
    }, 2000);
    return () => clearInterval(interval);
  }, [jobId]);

  if (!status) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#a78bfa" />
        <Text style={styles.loadingText}>加载中...</Text>
      </View>
    );
  }

  if (status.status === 'running') {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#a78bfa" />
        <Text style={styles.loadingText}>生成中 {status.progress || 0}%</Text>
        <Text style={styles.statusText}>{status.currentMessage}</Text>
      </View>
    );
  }

  if (status.status === 'failed') {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>❌ 生成失败</Text>
        <Text style={styles.errorDetail}>{status.error}</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>返回</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← 返回</Text>
      </TouchableOpacity>
      <Video
        source={{ uri: status.videoUrl }}
        style={styles.video}
        controls
        paused={paused}
        resizeMode="contain"
        onError={(e) => console.log(e)}
      />
      <Text style={styles.completeText}>✅ 视频已就绪</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  loadingContainer: { flex: 1, backgroundColor: '#0a0a0f', justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: '#e2e8f0', fontSize: 16, marginTop: 16 },
  statusText: { color: '#6b7280', fontSize: 13, marginTop: 8 },
  errorText: { color: '#ef4444', fontSize: 18 },
  errorDetail: { color: '#6b7280', fontSize: 13, marginTop: 8, padding: 16, textAlign: 'center' },
  video: { flex: 1 },
  backButton: { position: 'absolute', top: 50, left: 16, zIndex: 10 },
  backText: { color: '#fff', fontSize: 16 },
  completeText: { color: '#34d399', fontSize: 14, textAlign: 'center', padding: 16 },
  backBtn: { marginTop: 24, padding: 12, backgroundColor: '#7c3aed', borderRadius: 10 },
  backBtnText: { color: '#fff', fontSize: 14 },
});
