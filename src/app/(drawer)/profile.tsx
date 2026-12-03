import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ProfileScreen() {
  const { email } = useLocalSearchParams<{ email?: string }>();
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.content}>
        <ThemedText type="smallBold" style={styles.eyebrow}>DRAWER SCREEN</ThemedText>
        <ThemedText type="subtitle">My Profile</ThemedText>
        <View style={styles.card}>
          <View style={styles.avatar}><ThemedText style={styles.initials}>SP</ThemedText></View>
          <ThemedText type="smallBold" style={styles.name}>Student Profile</ThemedText>
          <ThemedText themeColor="textSecondary">{email || 'student@example.com'}</ThemedText>
        </View>
        <Pressable onPress={() => router.replace('/')} style={styles.button}>
          <ThemedText style={styles.buttonText}>Log out</ThemedText>
        </Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f1ea' }, content: { flex: 1, maxWidth: 760, width: '100%', alignSelf: 'center', padding: 20 },
  eyebrow: { color: '#b4512c', letterSpacing: 1.5, marginBottom: 4 }, card: { alignItems: 'center', backgroundColor: '#fffdf8', borderWidth: 1, borderColor: '#e5dfd2', borderRadius: 14, padding: 24, marginTop: 18 },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#eadfd0', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }, initials: { color: '#8a4a2e', fontWeight: '800', fontSize: 20 }, name: { marginBottom: 4 },
  button: { alignSelf: 'flex-start', backgroundColor: '#b4512c', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 18, marginTop: 16 }, buttonText: { color: '#fff', fontWeight: '700' },
});
