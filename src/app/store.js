import { configureStore } from '@reduxjs/toolkit';
import groupsReducer from '../features/groups/groupsSlice';

export const store = configureStore({
  reducer: {
    groups: groupsReducer,
    // modules: modulesReducer,    → on l'ajoutera à l'étape des modules
    // trainees: traineesReducer,  → M2
    // grades: gradesReducer,      → M3
  },
});