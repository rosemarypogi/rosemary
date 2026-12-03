import { create, isAxiosError } from 'axios';
import type { Student, StudentInput } from '@/store/studentsReducer';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, '');
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

const apiClient = create({
  baseURL: `${supabaseUrl ?? ''}/rest/v1`,
  timeout: 15000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    apikey: supabaseKey ?? '',
    Authorization: `Bearer ${supabaseKey ?? ''}`,
  },
});

function assertSupabaseConfigured() {
  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      'Supabase is not configured. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env, then restart Expo.',
    );
  }
}

function requireSingleStudent(students: Student[], operation: string): Student {
  const student = students[0];
  if (!student) {
    throw new Error(`Supabase did not return a student after the ${operation} operation.`);
  }
  return student;
}

export async function getStudents(): Promise<Student[]> {
  assertSupabaseConfigured();
  const response = await apiClient.get<Student[]>('/students', {
    params: { select: '*', order: 'created_at.desc' },
  });
  return response.data;
}

export async function createStudent(input: StudentInput): Promise<Student> {
  assertSupabaseConfigured();
  const response = await apiClient.post<Student[]>('/students', input, {
    params: { select: '*' },
    headers: { Prefer: 'return=representation' },
  });
  return requireSingleStudent(response.data, 'create');
}

export async function updateStudent(id: string, input: StudentInput): Promise<Student> {
  assertSupabaseConfigured();
  const response = await apiClient.patch<Student[]>('/students', input, {
    params: { id: `eq.${id}`, select: '*' },
    headers: { Prefer: 'return=representation' },
  });
  return requireSingleStudent(response.data, 'update');
}

export async function deleteStudent(id: string): Promise<string> {
  assertSupabaseConfigured();
  const response = await apiClient.delete<Student[]>('/students', {
    params: { id: `eq.${id}`, select: 'id' },
    headers: { Prefer: 'return=representation' },
  });
  if (response.data.length === 0) {
    throw new Error('The student was not found or could not be deleted.');
  }
  return id;
}

export function getStudentsApiError(error: unknown): string {
  if (isAxiosError(error)) {
    const data: unknown = error.response?.data;
    if (typeof data === 'object' && data !== null) {
      const errorData = data as Record<string, unknown>;
      for (const key of ['message', 'details', 'hint']) {
        const value = errorData[key];
        if (typeof value === 'string' && value) {
          return value;
        }
      }
    }
    return error.response
      ? `Supabase request failed: ${error.message}`
      : `Unable to reach Supabase: ${error.message}`;
  }
  return error instanceof Error ? error.message : 'An unexpected Supabase error occurred.';
}
