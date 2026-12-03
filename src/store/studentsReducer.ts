export const FETCH_STUDENTS_REQUEST = 'students/FETCH_STUDENTS_REQUEST';
export const FETCH_STUDENTS_SUCCESS = 'students/FETCH_STUDENTS_SUCCESS';
export const FETCH_STUDENTS_FAILURE = 'students/FETCH_STUDENTS_FAILURE';
export const CREATE_STUDENT_REQUEST = 'students/CREATE_STUDENT_REQUEST';
export const CREATE_STUDENT_SUCCESS = 'students/CREATE_STUDENT_SUCCESS';
export const CREATE_STUDENT_FAILURE = 'students/CREATE_STUDENT_FAILURE';
export const UPDATE_STUDENT_REQUEST = 'students/UPDATE_STUDENT_REQUEST';
export const UPDATE_STUDENT_SUCCESS = 'students/UPDATE_STUDENT_SUCCESS';
export const UPDATE_STUDENT_FAILURE = 'students/UPDATE_STUDENT_FAILURE';
export const DELETE_STUDENT_REQUEST = 'students/DELETE_STUDENT_REQUEST';
export const DELETE_STUDENT_SUCCESS = 'students/DELETE_STUDENT_SUCCESS';
export const DELETE_STUDENT_FAILURE = 'students/DELETE_STUDENT_FAILURE';

export type Student = {
  id: string;
  name: string;
  email: string;
  department: string;
  grade: string;
  created_at: string;
};

export type StudentInput = Omit<Student, 'id' | 'created_at'>;

export type StudentsState = {
  students: Student[];
  loading: boolean;
  saving: boolean;
  error: string | null;
  notice: string | null;
  mutationVersion: number;
};

type StudentsAction = {
  type: string;
  payload?: unknown;
};

export const initialStudentsState: StudentsState = {
  students: [],
  loading: false,
  saving: false,
  error: null,
  notice: null,
  mutationVersion: 0,
};

export function studentsReducer(
  state: StudentsState = initialStudentsState,
  action: StudentsAction,
): StudentsState {
  switch (action.type) {
    case FETCH_STUDENTS_REQUEST:
      return { ...state, loading: true, error: null, notice: null };
    case FETCH_STUDENTS_SUCCESS:
      return {
        ...state,
        students: action.payload as Student[],
        loading: false,
        error: null,
      };
    case FETCH_STUDENTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload as string,
      };
    case CREATE_STUDENT_REQUEST:
    case UPDATE_STUDENT_REQUEST:
    case DELETE_STUDENT_REQUEST:
      return { ...state, saving: true, error: null, notice: null };
    case CREATE_STUDENT_SUCCESS:
      return {
        ...state,
        students: [action.payload as Student, ...state.students],
        saving: false,
        error: null,
        notice: 'Student added successfully.',
        mutationVersion: state.mutationVersion + 1,
      };
    case UPDATE_STUDENT_SUCCESS: {
      const student = action.payload as Student;
      return {
        ...state,
        students: state.students.map((item) => item.id === student.id ? student : item),
        saving: false,
        error: null,
        notice: 'Student updated successfully.',
        mutationVersion: state.mutationVersion + 1,
      };
    }
    case DELETE_STUDENT_SUCCESS:
      return {
        ...state,
        students: state.students.filter((item) => item.id !== action.payload),
        saving: false,
        error: null,
        notice: 'Student deleted successfully.',
        mutationVersion: state.mutationVersion + 1,
      };
    case CREATE_STUDENT_FAILURE:
    case UPDATE_STUDENT_FAILURE:
    case DELETE_STUDENT_FAILURE:
      return {
        ...state,
        saving: false,
        error: action.payload as string,
      };
    default:
      return state;
  }
}

export const fetchStudentsRequest = () => ({ type: FETCH_STUDENTS_REQUEST });
export const createStudentRequest = (student: StudentInput) => ({
  type: CREATE_STUDENT_REQUEST,
  payload: student,
});
export const updateStudentRequest = (id: string, student: StudentInput) => ({
  type: UPDATE_STUDENT_REQUEST,
  payload: { id, student },
});
export const deleteStudentRequest = (id: string) => ({
  type: DELETE_STUDENT_REQUEST,
  payload: id,
});
