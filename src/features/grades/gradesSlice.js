import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchReferences = createAsyncThunk('grades/fetchReferences', async () => {
  const [trainees, modules] = await Promise.all([api.get('/trainees'), api.get('/modules')]);
  return { trainees: trainees.data, modules: modules.data };
});

export const fetchGrades = createAsyncThunk('grades/fetch', async () => {
  const res = await api.get('/grades');
  return res.data;
});

export const addGrade = createAsyncThunk('grades/add', async (grade) => {
  const res = await api.post('/grades', grade);
  return res.data;
});

export const updateGrade = createAsyncThunk('grades/update', async (grade) => {
  const res = await api.put(`/grades/${grade.id}`, grade);
  return res.data;
});

// PATCH : modifie une seule note (cc1, cc2 ou efm)
export const patchGrade = createAsyncThunk('grades/patch', async ({ id, changes }) => {
  const res = await api.patch(`/grades/${id}`, changes);
  return res.data;
});

export const deleteGrade = createAsyncThunk('grades/delete', async (id) => {
  await api.delete(`/grades/${id}`);
  return id;
});

const replaceGrade = (state, action) => {
  const i = state.items.findIndex((g) => g.id === action.payload.id);
  if (i !== -1) state.items[i] = action.payload;
};

const gradesSlice = createSlice({
  name: 'grades',
  initialState: { items: [], trainees: [], modules: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReferences.fulfilled, (state, action) => {
        state.trainees = action.payload.trainees;
        state.modules = action.payload.modules;
      })
      .addCase(fetchGrades.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchGrades.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchGrades.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addGrade.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateGrade.fulfilled, replaceGrade)
      .addCase(patchGrade.fulfilled, replaceGrade)
      .addCase(deleteGrade.fulfilled, (state, action) => {
        state.items = state.items.filter((g) => g.id !== action.payload);
      });
  },
});

export default gradesSlice.reducer;