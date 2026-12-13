import { configureStore } from '@reduxjs/toolkit';
import groupsReducer from '../features/groups/groupsSlice';
import traineesReducer from '../features/trainees/traineesSlice';

export const store = configureStore({
  reducer: {
    groups: groupsReducer,
    trainees: traineesReducer,
    // modules: modulesReducer,    → on l'ajoutera à l'étape des modules
    // grades: gradesReducer,      → M3
  },
});