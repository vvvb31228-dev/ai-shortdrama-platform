import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ScenesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎭 场景分镜</Text>
      <Text style={styles.empty}>暂无场景</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0f', padding: 16, paddingTop: 60 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#e2e8f0' },
  empty: { color: '#6b7280', textAlign: 'center', marginTop: 60, fontSize: 14 },
});
