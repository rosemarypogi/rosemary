import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleRegister() {
    if (!name.trim() || !email.includes('@') || password.length < 6) {
      setError('Complete all fields. Password must have 6 characters.');
      return;
    }
    router.replace({ pathname: '/', params: { email } });
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.content}>
        <Pressable onPress={() => router.back()}><ThemedText type="linkPrimary">Back to login</ThemedText></Pressable>
        <View style={styles.heading}>
          <ThemedText type="smallBold" style={styles.eyebrow}>STUDENT PORTAL</ThemedText>
          <ThemedText type="title">Create account</ThemedText>
          <ThemedText themeColor="textSecondary">Register to access the application.</ThemedText>
        </View>
        <View style={styles.form}>
          <ThemedText type="smallBold">Full name</ThemedText>
          <TextInput placeholder="Your name" placeholderTextColor="#7d8490" value={name} onChangeText={setName} style={styles.input} />
          <ThemedText type="smallBold">Email address</ThemedText>
          <TextInput autoCapitalize="none" keyboardType="email-address" placeholder="you@example.com" placeholderTextColor="#7d8490" value={email} onChangeText={setEmail} style={styles.input} />
          <ThemedText type="smallBold">Password</ThemedText>
          <TextInput secureTextEntry placeholder="At least 6 characters" placeholderTextColor="#7d8490" value={password} onChangeText={setPassword} style={styles.input} />
          {!!error && <ThemedText style={styles.error}>{error}</ThemedText>}
          <Pressable onPress={handleRegister} style={({ pressed }) => [styles.button, pressed && styles.pressed]}><ThemedText style={styles.buttonText}>Register</ThemedText></Pressable>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f1ea' },
  content: { flex: 1, width: '100%', maxWidth: 520, alignSelf: 'center', justifyContent: 'center', padding: Spacing.four },
  heading: { gap: Spacing.two, marginVertical: Spacing.five },
  eyebrow: { color: '#b4512c', letterSpacing: 1.5 },
  form: { gap: Spacing.two, backgroundColor: '#fffdf8', padding: Spacing.four, borderRadius: 12, borderWidth: 1, borderColor: '#e5dfd2' },
  input: { backgroundColor: '#f7f4ee', borderWidth: 1, borderColor: '#d9d1c2', borderRadius: 8, paddingHorizontal: Spacing.three, paddingVertical: 13, fontSize: 16, color: '#242321' },
  error: { color: '#b3261e', marginTop: Spacing.one },
  button: { backgroundColor: '#b4512c', alignItems: 'center', paddingVertical: 14, borderRadius: 8, marginTop: Spacing.two },
  buttonText: { color: '#ffffff', fontWeight: '700' },
  pressed: { opacity: 0.75 },
});