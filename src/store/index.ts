import { configureStore } from '@reduxjs/toolkit';
import { authApi } from './auth/authApi';
import { createClassApi } from './class/classApi';
import { createSubjectApi } from './subject/subjectApi';
import { createTeacherApi } from './teacher/teacherApi';
import { userApi } from './user/userApi';
import { createStudentApi } from './student/studentApi';
import { createClassTeacherApi } from './class-teacher/classTeacherApi';
import { createClassSubjectApi } from './class-subject/classSubjectApi';
import { createTeacherSubjectApi } from './teacher-subject/teacherSubjectApi';
import { createEventApi } from './event/eventApi';
import { createEnrollmentApi } from './enrollment/enrollmentApi';
import { createFeeStructureApi } from './fee-structure/feeStructureApi';
import { createStudentFeesApi } from './student-fees/studentFeesApi';
import { createPayFeeStudentApi } from './pay-Fee-Student/payFeeStudentApi';
import { createPaymentApi } from './payment/paymentApi';

export const store = configureStore({
  reducer: {
      [authApi.reducerPath] : authApi.reducer,
      [createClassApi.reducerPath]:createClassApi.reducer,
      [createSubjectApi.reducerPath]: createSubjectApi.reducer,
      [createTeacherApi.reducerPath]: createTeacherApi.reducer,
      [createStudentApi.reducerPath]: createStudentApi.reducer,
      [userApi.reducerPath]: userApi.reducer,
      [createClassTeacherApi.reducerPath]: createClassTeacherApi.reducer,
      [createClassSubjectApi.reducerPath]: createClassSubjectApi.reducer,
      [createTeacherSubjectApi.reducerPath]: createTeacherSubjectApi.reducer,
      [createEventApi.reducerPath]: createEventApi.reducer,
      [createEnrollmentApi.reducerPath]: createEnrollmentApi.reducer,
      [createFeeStructureApi.reducerPath]: createFeeStructureApi.reducer,
      [createStudentFeesApi.reducerPath]: createStudentFeesApi.reducer,
      [createPayFeeStudentApi.reducerPath]: createPayFeeStudentApi.reducer,
      [createPaymentApi.reducerPath]: createPaymentApi.reducer
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware().concat(authApi.middleware).concat(createClassApi.middleware).concat(createSubjectApi.middleware).concat(createTeacherApi.middleware).concat(userApi.middleware).concat(createStudentApi.middleware).concat(createClassTeacherApi.middleware).concat(createClassSubjectApi.middleware).concat(createTeacherSubjectApi.middleware).concat(createEventApi.middleware).concat(createEnrollmentApi.middleware).concat(createFeeStructureApi.middleware).concat(createStudentFeesApi.middleware).concat(createPayFeeStudentApi.middleware).concat(createPaymentApi.middleware)
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
