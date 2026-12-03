import { ScrollView, SafeAreaView, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const layers = [
  ['Screens', 'src/app/dashboard.tsx renders the student list, search, and CRUD form.'],
  ['Components', 'src/components/students contains the reusable student card and create/edit form.'],
  ['Services', 'src/services/studentsApi.ts configures Axios and calls Supabase PostgREST endpoints.'],
  ['Reducers', 'src/store/studentsReducer.ts initializes the record/loading/error state and handles actions.'],
  ['Sagas', 'src/sagas/studentsSaga.ts performs each asynchronous request and dispatches success or failure.'],
  ['Store', 'src/store/index.ts combines the reducer and runs the Saga middleware.'],
];

export default function ActivityScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="smallBold" style={styles.eyebrow}>PROJECT ARCHITECTURE</ThemedText>
          <ThemedText type="subtitle">How the CRUD flow works</ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.intro}>
            Screens dispatch Redux actions. Sagas call the Axios service, then reducers update the UI state.
          </ThemedText>
          {layers.map(([title, detail]) => (
            <View key={title} style={styles.layer}>
              <ThemedText type="smallBold" style={styles.layerTitle}>{title}</ThemedText>
              <ThemedText themeColor="textSecondary" style={styles.layerDetail}>{detail}</ThemedText>
            </View>
          ))}
          <View style={styles.note}>
            <ThemedText type="smallBold">Supabase configuration</ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.layerDetail}>
              Copy .env.example to .env, add your project URL and publishable key, then restart Expo.
              Apply supabase/schema.sql in the Supabase SQL Editor before using the records screen.
            </ThemedText>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f1ea' },
  safeArea: { flex: 1, width: '100%', maxWidth: 760, alignSelf: 'center' },
  content: { padding: 20, gap: 12 },
  eyebrow: { color: '#b4512c', letterSpacing: 1.4 },
  intro: { lineHeight: 21, marginBottom: 2 },
  layer: { backgroundColor: '#fffdf8', borderWidth: 1, borderColor: '#e5dfd2', borderRadius: 12, padding: 15, gap: 5 },
  layerTitle: { color: '#b4512c' },
  layerDetail: { lineHeight: 20 },
  note: { backgroundColor: '#eaf1e7', borderColor: '#c9d8c3', borderWidth: 1, borderRadius: 12, padding: 15, gap: 6 },
});
