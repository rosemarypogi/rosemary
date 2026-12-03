import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function StudentDetailScreen() {
  const { id, name, department, grade, email } = useLocalSearchParams<{ id?: string; name?: string; department?: string; grade?: string; email?: string }>();
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.content}>
        <ThemedText type="smallBold" style={styles.eyebrow}>STACK NAVIGATOR</ThemedText>
        <ThemedText type="subtitle">Student Details</ThemedText>
        <View style={styles.hero}><ThemedText style={styles.initials}>{(name || 'Student').split(' ').map((part) => part[0]).join('')}</ThemedText></View>
        <ThemedText type="subtitle" style={styles.name}>{name || 'Unknown student'}</ThemedText>
        <View style={styles.card}>
          <Detail label="Student ID" value={id || 'Unknown'} />
          <Detail label="Department" value={department || 'Unknown'} />
          <Detail label="Grade" value={grade || 'Unknown'} />
          <Detail label="Email" value={email || 'Unknown'} />
        </View>
        <Pressable onPress={() => router.back()} style={styles.button}><ThemedText style={styles.buttonText}>← Back to Students</ThemedText></Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return <View style={styles.row}><ThemedText themeColor="textSecondary">{label}</ThemedText><ThemedText type="smallBold">{value}</ThemedText></View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f1ea' }, content: { flex: 1, maxWidth: 760, width: '100%', alignSelf: 'center', padding: 20 },
  eyebrow: { color: '#b4512c', letterSpacing: 1.5, marginBottom: 8 }, hero: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#eadfd0', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginTop: 12 }, initials: { fontSize: 28, fontWeight: '800', color: '#8a4a2e' },
  name: { textAlign: 'center', marginTop: 14 }, card: { backgroundColor: '#fffdf8', borderWidth: 1, borderColor: '#e5dfd2', borderRadius: 12, paddingHorizontal: 16, marginTop: 14 }, row: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#eee8dc' },
  button: { alignSelf: 'flex-start', backgroundColor: '#b4512c', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 18, marginTop: 16 }, buttonText: { color: '#fff', fontWeight: '700' },
});
