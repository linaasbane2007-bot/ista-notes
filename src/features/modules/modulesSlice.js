import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// ---------- Thunks : les appels à l'API ----------
export const fetchModules = createAsyncThunk('modules/fetch', async () => {
  const response = await api.get('/modules');
  return response.data;
});

export const addModule = createAsyncThunk('modules/add', async (module) => {
  const response = await api.post('/modules', module);
  return response.data;
});

export const updateModule = createAsyncThunk('modules/update', async (module) => {
  const response = await api.put(`/modules/${module.id}`, module);
  return response.data;
});

export const deleteModule = createAsyncThunk('modules/delete', async (id) => {
  await api.delete(`/modules/${id}`);
  return id;
});

// ---------- Slice ----------
const modulesSlice = createSlice({
  name: 'modules',
  initialState: { list: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchModules.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchModules.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(fetchModules.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addModule.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(updateModule.fulfilled, (state, action) => {
        state.list = state.list.map((m) => (m.id === action.payload.id ? action.payload : m));
      })
      .addCase(deleteModule.fulfilled, (state, action) => {
        state.list = state.list.filter((m) => m.id !== action.payload);
      });
  },
});

// ---------- Sélecteurs ----------
export const selectAllModules = (state) => state.modules.list;
export const selectModuleById = (state, id) =>
  state.modules.list.find((m) => m.id === Number(id));

export default modulesSlice.reducer;