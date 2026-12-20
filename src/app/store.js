import { configureStore } from '@reduxjs/toolkit';
import groupsReducer from '../features/groups/groupsSlice';
import modulesReducer from '../features/modules/modulesSlice';

export const store = configureStore({
  reducer: {
    groups: groupsReducer,
    modules: modulesReducer,
    // trainees: traineesReducer,  → M2
    // grades: gradesReducer,      → M3
  },
});