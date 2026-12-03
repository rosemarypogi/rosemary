import { call, put, takeLatest, takeLeading } from 'redux-saga/effects';
import {
  createStudent,
  deleteStudent,
  getStudents,
  getStudentsApiError,
  updateStudent,
} from '@/services/studentsApi';
import type { Student, StudentInput } from '@/store/studentsReducer';
import {
  CREATE_STUDENT_FAILURE,
  CREATE_STUDENT_REQUEST,
  CREATE_STUDENT_SUCCESS,
  DELETE_STUDENT_FAILURE,
  DELETE_STUDENT_REQUEST,
  DELETE_STUDENT_SUCCESS,
  FETCH_STUDENTS_FAILURE,
  FETCH_STUDENTS_REQUEST,
  FETCH_STUDENTS_SUCCESS,
  UPDATE_STUDENT_FAILURE,
  UPDATE_STUDENT_REQUEST,
  UPDATE_STUDENT_SUCCESS,
} from '@/store/studentsReducer';

type UpdatePayload = { id: string; student: StudentInput };

function* fetchStudentsSaga() {
  try {
    const students: Student[] = yield call(getStudents);
    yield put({ type: FETCH_STUDENTS_SUCCESS, payload: students });
  } catch (error) {
    yield put({
      type: FETCH_STUDENTS_FAILURE,
      payload: getStudentsApiError(error),
    });
  }
}

function* createStudentSaga(action: {
  type: typeof CREATE_STUDENT_REQUEST;
  payload: StudentInput;
}) {
  try {
    const student: Student = yield call(createStudent, action.payload);
    yield put({ type: CREATE_STUDENT_SUCCESS, payload: student });
  } catch (error) {
    yield put({
      type: CREATE_STUDENT_FAILURE,
      payload: getStudentsApiError(error),
    });
  }
}

function* updateStudentSaga(action: {
  type: typeof UPDATE_STUDENT_REQUEST;
  payload: UpdatePayload;
}) {
  try {
    const student: Student = yield call(
      updateStudent,
      action.payload.id,
      action.payload.student,
    );
    yield put({ type: UPDATE_STUDENT_SUCCESS, payload: student });
  } catch (error) {
    yield put({
      type: UPDATE_STUDENT_FAILURE,
      payload: getStudentsApiError(error),
    });
  }
}

function* deleteStudentSaga(action: {
  type: typeof DELETE_STUDENT_REQUEST;
  payload: string;
}) {
  try {
    const id: string = yield call(deleteStudent, action.payload);
    yield put({ type: DELETE_STUDENT_SUCCESS, payload: id });
  } catch (error) {
    yield put({
      type: DELETE_STUDENT_FAILURE,
      payload: getStudentsApiError(error),
    });
  }
}

export function* studentsSaga() {
  yield takeLatest(FETCH_STUDENTS_REQUEST, fetchStudentsSaga);
  yield takeLeading(CREATE_STUDENT_REQUEST, createStudentSaga);
  yield takeLeading(UPDATE_STUDENT_REQUEST, updateStudentSaga);
  yield takeLeading(DELETE_STUDENT_REQUEST, deleteStudentSaga);
}
