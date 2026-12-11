import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';
// ---------- Thunks : les appels à l'API ----------

// GET /groups : récupérer tous les groupes
export const fetchGroups = createAsyncThunk('groups/fetch', async () => {
  const response = await api.get('/groups');
  return response.data;
});
// POST /groups : ajouter un groupe
export const addGroup = createAsyncThunk('groups/add', async (group) => {
  const response = await api.post('/groups', group);
  return response.data;
});
// PUT /groups/:id : modifier un groupe
export const updateGroup = createAsyncThunk('groups/update', async (group) => {
  const response = await api.put(`/groups/${group.id}`, group);
  return response.data;
});
// DELETE /groups/:id : supprimer un groupe
export const deleteGroup = createAsyncThunk('groups/delete', async (id) => {
  await api.delete(`/groups/${id}`);
  return id; // on renvoie l'id pour savoir lequel retirer de la liste
});
// ---------- Slice ----------

const groupsSlice = createSlice({
  name: 'groups',
  initialState: {
    list: [],        // les groupes
    status: 'idle',  // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,     // message d'erreur éventuel
  }, reducers: {},
  extraReducers: (builder) => {
    builder
      // Chargement de la liste
      .addCase(fetchGroups.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchGroups.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(fetchGroups.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Ajout
      .addCase(addGroup.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      // Modification
      .addCase(updateGroup.fulfilled, (state, action) => {
        state.list = state.list.map((g) =>
          g.id === action.payload.id ? action.payload : g
        );
      })
      // Suppression
      .addCase(deleteGroup.fulfilled, (state, action) => {
        state.list = state.list.filter((g) => g.id !== action.payload);
      });
  },
});

// ---------- Sélecteurs : pour lire les données facilement ----------
export const selectAllGroups = (state) => state.groups.list;
export const selectGroupById = (state, id) =>
  state.groups.list.find((g) => g.id === Number(id));

export default groupsSlice.reducer;