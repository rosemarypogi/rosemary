import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { StudentCard } from '@/components/students/student-card';
import { StudentForm } from '@/components/students/student-form';
import type { AppDispatch, RootState } from '@/store';
import {
  createStudentRequest,
  deleteStudentRequest,
  fetchStudentsRequest,
  updateStudentRequest,
  type Student,
} from '@/store/studentsReducer';

function StudentDirectory() {
  const dispatch = useDispatch<AppDispatch>();
  const { students, loading, saving, error, notice, mutationVersion } = useSelector(
    (state: RootState) => state.students,
  );
  const [query, setQuery] = useState('');
  const [formState, setFormState] = useState<{
    student: Student | null;
    mutationVersion: number;
  } | null>(null);

  useEffect(() => {
    dispatch(fetchStudentsRequest());
  }, [dispatch]);

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.department}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  function confirmDelete(student: Student) {
    Alert.alert(
      'Delete student?',
      `This permanently removes ${student.name} from Supabase.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => dispatch(deleteStudentRequest(student.id)),
        },
      ],
    );
  }

  function saveStudent(input: Parameters<typeof createStudentRequest>[0]) {
    if (formState?.student) {
      dispatch(updateStudentRequest(formState.student.id, input));
    } else {
      dispatch(createStudentRequest(input));
    }
  }

  const formVisible = formState !== null && formState.mutationVersion === mutationVersion;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <View style={styles.heading}>
            <ThemedText type="smallBold" style={styles.eyebrow}>SUPABASE STUDENT RECORDS</ThemedText>
            <ThemedText type="subtitle" style={styles.title}>Campus Records</ThemedText>
            <ThemedText themeColor="textSecondary">
              {students.length} {students.length === 1 ? 'record' : 'records'} in your database
            </ThemedText>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add student"
            onPress={() => setFormState({ student: null, mutationVersion })}
            style={styles.addButton}
          >
            <ThemedText style={styles.addButtonText}>+ Add</ThemedText>
          </Pressable>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            accessibilityLabel="Search student records"
            value={query}
            onChangeText={setQuery}
            placeholder="Search name, email, department"
            placeholderTextColor="#8b8b82"
            style={styles.search}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Refresh student records"
            onPress={() => dispatch(fetchStudentsRequest())}
            disabled={loading}
            style={[styles.refreshButton, loading && styles.disabled]}
          >
            <ThemedText style={styles.refreshText}>Refresh</ThemedText>
          </Pressable>
        </View>

        {!!notice && (
          <View style={styles.notice}>
            <ThemedText style={styles.noticeText}>{notice}</ThemedText>
          </View>
        )}

        {!!error && (
          <View style={styles.errorCard}>
            <ThemedText type="smallBold" style={styles.errorTitle}>Request failed</ThemedText>
            <ThemedText style={styles.errorMessage}>{error}</ThemedText>
            <Pressable
              onPress={() => dispatch(fetchStudentsRequest())}
              style={styles.retryButton}
            >
              <ThemedText style={styles.retryText}>Try again</ThemedText>
            </Pressable>
          </View>
        )}

        {loading && students.length === 0 ? (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color="#b4512c" />
            <ThemedText themeColor="textSecondary">Loading records from Supabase...</ThemedText>
          </View>
        ) : (
          <FlatList
            data={filteredStudents}
            keyExtractor={(student) => student.id}
            renderItem={({ item }) => (
              <StudentCard
                student={item}
                disabled={saving}
                onEdit={(student) => setFormState({ student, mutationVersion })}
                onDelete={confirmDelete}
              />
            )}
            contentContainerStyle={styles.list}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            refreshControl={
              <RefreshControl
                refreshing={loading}
                onRefresh={() => {
                  dispatch(fetchStudentsRequest());
                }}
                tintColor="#b4512c"
              />
            }
            ListEmptyComponent={
              !error ? (
                <View style={styles.empty}>
                  <ThemedText type="smallBold">
                    {query ? 'No matching students.' : 'No student records yet.'}
                  </ThemedText>
                  <ThemedText themeColor="textSecondary">
                    {query ? 'Try a different search.' : 'Add a student to create the first record.'}
                  </ThemedText>
                </View>
              ) : undefined
            }
          />
        )}
      </SafeAreaView>

      {formVisible && formState && (
        <StudentForm
          key={formState.student?.id ?? 'new'}
          student={formState.student}
          submitting={saving}
          error={error}
          onClose={() => setFormState(null)}
          onSubmit={saveStudent}
        />
      )}
    </ThemedView>
  );
}

export default function DashboardScreen() {
  return <StudentDirectory />;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f1ea' },
  safeArea: { flex: 1, width: '100%', maxWidth: 760, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 18 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, gap: 12 },
  heading: { flex: 1, gap: 3 },
  eyebrow: { color: '#b4512c', letterSpacing: 1.4 },
  title: { fontSize: 32, lineHeight: 38 },
  addButton: { backgroundColor: '#b4512c', borderRadius: 9, paddingHorizontal: 15, paddingVertical: 12 },
  addButtonText: { color: '#fff', fontWeight: '700' },
  searchRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  search: { flex: 1, backgroundColor: '#fffdf8', borderWidth: 1, borderColor: '#e5dfd2', borderRadius: 10, paddingHorizontal: 13, paddingVertical: 11, color: '#242321' },
  refreshButton: { borderWidth: 1, borderColor: '#b4512c', borderRadius: 9, paddingHorizontal: 12, justifyContent: 'center' },
  refreshText: { color: '#b4512c', fontWeight: '700' },
  disabled: { opacity: 0.5 },
  notice: { backgroundColor: '#eaf1e7', borderWidth: 1, borderColor: '#c9d8c3', borderRadius: 9, padding: 10, marginBottom: 10 },
  noticeText: { color: '#28734a', fontWeight: '600' },
  errorCard: { backgroundColor: '#fff5f2', borderRadius: 12, borderWidth: 1, borderColor: '#efb9aa', padding: 14, gap: 6, marginBottom: 10 },
  errorTitle: { color: '#9f2f1f' },
  errorMessage: { lineHeight: 20, color: '#5d2b24' },
  retryButton: { alignSelf: 'flex-start', backgroundColor: '#b4512c', borderRadius: 8, paddingVertical: 9, paddingHorizontal: 13, marginTop: 3 },
  retryText: { color: '#fff', fontWeight: '700' },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  list: { paddingTop: 6, paddingBottom: 28, flexGrow: 1 },
  separator: { height: 10 },
  empty: { alignItems: 'center', gap: 5, paddingHorizontal: 20, paddingVertical: 36 },
});
