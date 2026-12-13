import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from '../../api/axios';
//--Thunks:les appels a l'api
//GET/trainees:recupere tous les stagiares
export const fetchTrainees = createAsyncThunk('trainees/fetch',
    async()=>{
        const response=await api.get('/trainees');
        return response.data;
    }
);
//POST /trainees:ajouter un stagaire
export const addTrainee=createAsyncThunk('trainees/add',
    async(trainee)=>{
        const response=await api.post('/trainees',trainee);
        return response.data;
    }
);
//PUT /trainees/:id:modifier un stagiaire
export const updateTrainee=createAsyncThunk('trainees/update',
    async(trainee)=>{
        const response=await api.put(`/trainees/${trainee.id}`,trainee);
        return response.data;
    }
);
//DELETE/trainees/:id:supprimer un stagiaire
export const deleteTrainee=createAsyncThunk('trainees/delete',
    async(id)=>{
        await api.delete(`/trainees/${id}`);
        return id;
    }
);
//-----slice
const traineesSlice=createSlice({
    name:'trainees',
    initialState:{
        list:[],
        status:'idle',
        error:null,
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        //chargement de la liste
        .addCase(fetchTrainees.pending,(state)=>{
            state.status='loading';
            state.error=null;
        })
        .addCase(fetchTrainees.fulfilled,(state,action)=>{
            state.status='succeeded';
            state.list=action.payload;
        })
        .addCase(fetchTrainees.rejected,(state,action)=>{
            state.status='failed';
            state.error=action.error.message;
        })
        //ajout
        .addCase(addTrainee.fulfilled,(state,action)=>{
            state.list.push(action.payload);
        })
        //modification
        .addCase(updateTrainee.fulfilled,(state,action)=>{
            state.list=state.list.map((t)=>
            t.id===action.payload.id ? action.payload:t);
        })
        //suppresion
        .addCase(deleteTrainee.fulfilled,(state,action)=>{
            state.list=state.list.filter((t)=>t.id !==action.payload);
        });
    },
});
//----selecteurs
export const selectAllTrainees=(state)=>state.trainees.list;
export const selectTraineeById=(state,id)=>
    state.trainees.list.find((t)=>t.id===Number(id));
export default traineesSlice.reducer;