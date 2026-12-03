import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import type { Student } from '@/store/studentsReducer';

type StudentCardProps = {
  student: Student;
  disabled: boolean;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
};

export function StudentCard({ student, disabled, onEdit, onDelete }: StudentCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}><ThemedText style={styles.initials}>{student.name.split(' ').map((part) => part[0]).join('')}</ThemedText></View>
      <View style={styles.info}>
        <ThemedText type="smallBold">{student.name}</ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.detail}>{student.department}</ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.detail}>{student.email}</ThemedText>
      </View>
      <View style={styles.actions}>
        <View style={styles.grade}><ThemedText type="smallBold" style={styles.gradeText}>{student.grade}</ThemedText></View>
        <View style={styles.actionRow}>
          <Pressable disabled={disabled} onPress={() => onEdit(student)} hitSlop={6}>
            <ThemedText style={[styles.edit, disabled && styles.disabled]}>Edit</ThemedText>
          </Pressable>
          <Pressable disabled={disabled} onPress={() => onDelete(student)} hitSlop={6}>
            <ThemedText style={[styles.delete, disabled && styles.disabled]}>Delete</ThemedText>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fffdf8', borderWidth: 1, borderColor: '#e5dfd2', borderRadius: 14, padding: 14, gap: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#eadfd0', alignItems: 'center', justifyContent: 'center' },
  initials: { color: '#8a4a2e', fontWeight: '800' },
  info: { flex: 1, minWidth: 0 }, detail: { fontSize: 12, lineHeight: 17 }, actions: { alignItems: 'flex-end', gap: 8 },
  grade: { minWidth: 40, alignItems: 'center', borderRadius: 8, backgroundColor: '#f1ede4', paddingVertical: 5 }, gradeText: { color: '#28734a' },
  actionRow: { flexDirection: 'row', gap: 12 },
  edit: { color: '#28734a', fontWeight: '700', fontSize: 12 },
  delete: { color: '#a12d21', fontWeight: '700', fontSize: 12 },
  disabled: { opacity: 0.45 },
});
