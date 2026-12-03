import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import type { Student, StudentInput } from '@/store/studentsReducer';

type StudentFormProps = {
  student: Student | null;
  submitting: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (input: StudentInput) => void;
};

const emptyStudent: StudentInput = {
  name: '',
  email: '',
  department: '',
  grade: '',
};

export function StudentForm({
  student,
  submitting,
  error,
  onClose,
  onSubmit,
}: StudentFormProps) {
  const [values, setValues] = useState<StudentInput>(() => student ? {
    name: student.name,
    email: student.email,
    department: student.department,
    grade: student.grade,
  } : emptyStudent);
  const [validationError, setValidationError] = useState<string | null>(null);

  function updateField(field: keyof StudentInput, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function submit() {
    const input = {
      name: values.name.trim(),
      email: values.email.trim(),
      department: values.department.trim(),
      grade: values.grade.trim(),
    };
    if (!input.name || !input.email || !input.department || !input.grade) {
      setValidationError('Complete all fields before saving.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
      setValidationError('Enter a valid email address.');
      return;
    }
    setValidationError(null);
    onSubmit(input);
  }

  return (
    <Modal visible animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.sheet}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <ThemedText type="smallBold" style={styles.eyebrow}>STUDENT RECORD</ThemedText>
            <ThemedText type="subtitle" style={styles.title}>
              {student ? 'Edit student' : 'Add student'}
            </ThemedText>
            <View style={styles.fields}>
              <ThemedText type="smallBold">Full name</ThemedText>
              <TextInput
                accessibilityLabel="Full name"
                value={values.name}
                onChangeText={(value) => updateField('name', value)}
                placeholder="e.g. Alex Johnson"
                style={styles.input}
              />
              <ThemedText type="smallBold">Email</ThemedText>
              <TextInput
                accessibilityLabel="Email"
                value={values.email}
                onChangeText={(value) => updateField('email', value)}
                placeholder="alex@example.com"
                autoCapitalize="none"
                keyboardType="email-address"
                style={styles.input}
              />
              <ThemedText type="smallBold">Department</ThemedText>
              <TextInput
                accessibilityLabel="Department"
                value={values.department}
                onChangeText={(value) => updateField('department', value)}
                placeholder="e.g. Computer Science"
                style={styles.input}
              />
              <ThemedText type="smallBold">Grade</ThemedText>
              <TextInput
                accessibilityLabel="Grade"
                value={values.grade}
                onChangeText={(value) => updateField('grade', value)}
                placeholder="e.g. A"
                style={styles.input}
              />
            </View>
            {!!validationError && <ThemedText style={styles.error}>{validationError}</ThemedText>}
            {!!error && <ThemedText style={styles.error}>{error}</ThemedText>}
            <View style={styles.actions}>
              <Pressable
                disabled={submitting}
                onPress={onClose}
                style={[styles.cancelButton, submitting && styles.disabled]}
              >
                <ThemedText style={styles.cancelText}>Cancel</ThemedText>
              </Pressable>
              <Pressable
                disabled={submitting}
                onPress={submit}
                style={[styles.saveButton, submitting && styles.disabled]}
              >
                <ThemedText style={styles.saveText}>
                  {submitting ? 'Saving...' : 'Save student'}
                </ThemedText>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(25, 23, 20, 0.42)' },
  sheet: { maxHeight: '92%', width: '100%', maxWidth: 620, alignSelf: 'center', backgroundColor: '#fffdf8', borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 22, paddingBottom: 28 },
  eyebrow: { color: '#b4512c', letterSpacing: 1.4 },
  title: { marginTop: 4, marginBottom: 16 },
  fields: { gap: 8 },
  input: { backgroundColor: '#f7f4ee', borderWidth: 1, borderColor: '#d9d1c2', borderRadius: 9, paddingHorizontal: 13, paddingVertical: 11, color: '#242321', marginBottom: 4 },
  error: { color: '#a12d21', marginTop: 10, lineHeight: 20 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 18 },
  cancelButton: { borderWidth: 1, borderColor: '#cfc7b8', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 9 },
  cancelText: { color: '#514e48', fontWeight: '700' },
  saveButton: { backgroundColor: '#b4512c', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 9 },
  saveText: { color: '#fff', fontWeight: '700' },
  disabled: { opacity: 0.55 },
});
