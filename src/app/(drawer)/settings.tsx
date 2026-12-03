import { Pressable, SafeAreaView, StyleSheet, Switch, View } from 'react-native';
import { useState } from 'react';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.content}>
        <ThemedText type="smallBold" style={styles.eyebrow}>DRAWER SCREEN</ThemedText>
        <ThemedText type="subtitle">Settings</ThemedText>
        <View style={styles.card}>
          <Setting label="Notifications" value={notifications} onChange={setNotifications} />
          <Setting label="Compact mode" value={compactMode} onChange={setCompactMode} />
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

function Setting({ label, value, onChange }: { label: string; value: boolean; onChange: (value: boolean) => void }) {
  return <View style={styles.row}><ThemedText type="smallBold">{label}</ThemedText><Switch value={value} onValueChange={onChange} trackColor={{ true: '#b4512c' }} /></View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f1ea' }, content: { flex: 1, maxWidth: 760, width: '100%', alignSelf: 'center', padding: 20 },
  eyebrow: { color: '#b4512c', letterSpacing: 1.5, marginBottom: 4 }, card: { backgroundColor: '#fffdf8', borderWidth: 1, borderColor: '#e5dfd2', borderRadius: 14, paddingHorizontal: 16, marginTop: 18 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#eee8dc' },
});
