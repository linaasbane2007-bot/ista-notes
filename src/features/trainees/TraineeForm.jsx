import { useEffect, useReducer, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { addTrainee, updateTrainee, fetchTrainees, selectTraineeById } from './traineesSlice';
import { fetchGroups, selectAllGroups } from '../groups/groupsSlice';

const initialState={
    cef:'',
    nom:'',
    prenom:'',
    dateNaissance: '',
    groupId: ''
};
function formReducer(state,action){
    switch(action.type){
        case'CHANGE':
        return{
            ...state,[action.field]:action.value
        };
        case 'SET_DATA':
        return action.payload;
        case'RESET':
        return initialState;
        default:
            return state;
    }
}
export default function TraineeForm(){
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const{id}=useParams();
    //gerer les donnees du form avec useReducer
    const[form,formDispatch]=useReducer(
        formReducer,
        initialState
    );
    //gerer mssgs d'erreur
    const[error,setError]=useState('');
    //referencer le premier champ du formulaire
    const cefRef=useRef(null);
    //recuperer liste grps
    const groups=useSelector(selectAllGroups);
    const groupsStatus=useSelector((state)=>state.groups.status)
    //recuperer le stagiaire a modifier
    const trainee=useSelector((state)=>selectTraineeById(state,id)
    );
    const traineesStatus=useSelector((state)=>state.trainees.status
    );
    //charger grps
    useEffect(()=>{
        if(groupsStatus==='idle'){
            dispatch(fetchGroups());
        }
    },[groupsStatus,dispatch]);
    //charger stags en cas de midification
    useEffect(()=>{
        if(id&&traineesStatus==='idle'){
            dispatch(fetchTrainees());
        }
    },[id,traineesStatus,dispatch]);
    //reomplir form avc les donnees d stgr
    useEffect(()=>{
        if(id&&trainee){
            formDispatch({
                type:'SET_DATA',
                payload:{
                    cef:trainee.cef||'',
                    nom:trainee.nom||'',
                    prenom:trainee.prenom||'',
                    dateNaissance:trainee.dateNaissance||'',
                    groupId:String(trainee.groupId||'')
                }
            });

        }
    },[id,trainee]);
    //donner focus au premier champs
    useEffect(()=>{
        cefRef.current?.focus();
    },[]);
    //gerer le chanment des champs
    const handleChange=(e)=>{
        formDispatch({
            type:'CHANGE',
            field:e.target.name,
            value:e.target.value
        });
    };
    //envoyer form
    const handleSubmit=async(e)=>{e.preventDefault();
        //verifier les champs obligatoires
        if(
            !form.cef.trim()||
            !form.nom.trim()||
            !form.prenom.trim()||
            !form.dateNaissance||
            !form.groupId
        ){
            setError('Veuillez remplir tous les champs.');
            return;
        }
        //verifier la date de naissance
        const today=new Date().toISOString().split('T')[0];
        if(form.dateNaissance>today){
            setError('La date de naissance ne paut pas etre dans le futur:/');
            return;
        }
        if(id&&!trainee){
            setError('Stagiaire introuvable.');
            return;
        }
        try{
            setError('');
            const data={
                ...form,
                cef:form.cef.trim(),
                nom:form.nom.trim(),
                prenom:form.prenom.trim(),
                groupId:Number(form.groupId)
            };
            //update stagr
            if(id){
                await dispatch(
                    updateTrainee({...data,
                        id:trainee.id
                    })
                ).unwrap();
            }
            //ajouter nv stagr
            else{
                await dispatch(addTrainee(data)).unwrap();
            }
            navigate('/trainees');
        }catch(err){
            setError(err.message||'Une erreur est survenue.');
        }
    };
    //aficher changment pendant la recuperation des donnees
    if(
        (id&&traineesStatus==='loading')||groupsStatus==='loading'
    ){return(
        <div className="container py-4">
            <p>Chargement...</p>
        </div>
    );}
    //verefier si le stgr existe
    if(id&&traineesStatus==='succeeded'&&!trainee){
        return(
            <div className="container py-4">
                <div className="alert alert-danger">Stagiaire introuvable!</div>
                <button className="btn btn-secondary" onClick={()=>navigate('/trainees')}>Retour</button>
            </div>
        );
    }return(
        <div className="container py-4">
            <h2 className="mb-3">{id?'Modifier un stagiaire':'Ajouter un stagiaire'}</h2>
            {error&&(
                <div className="alert alert-danger">{error}</div>
            )}
            {groupsStatus==='failed'&&(
                <div className="alert alert-danger">Impossible de charger les groupes.</div>
            )}
            <form onSubmit={handleSubmit}>
                {/* champ cef */}
                <div className="mb-3">
                    <label className="form-label">CEF</label>
                    <input type="text" ref={cefRef} name="cef" className="form-control"
                    value={form.cef} onChange={handleChange} required/>
                </div>
                {/* champ nom */}
                <div className="mb-3">
                    <label className="form-label">Nom</label>
                    <input type="text" name="nom" className="form-control"
                    value={form.nom} onChange={handleChange} required/>
                </div>
                {/* champ prenom */}
                <div className="mb-3">
                    <label className="form-label">Prenom</label>
                    <input type="text" name="prenom" className="form-control"
                    value={form.prenom} onChange={handleChange} required/>
                </div>
                {/* champ date de naissance */}
                <div className="mb-3">
                    <label className="form-label">Date de naissance</label>
                    <input type="date" name="dateNaissance" className="form-control"
                    value={form.dateNaissance} onChange={handleChange} required/>
                </div>
                {/* selection d grps */}
                <div className="mb-3">
                    <label className="form-label">Groupe</label>
                    <select name="groupId" className="form-select"
                    value={form.groupId} onChange={handleChange} required>
                        <option value="">Sélectionner un groupe</option>
                        {groups.map((group)=>(
                            <option key={group.id} value={group.id}>{group.code}</option>
                        ))}
                    </select>
                </div>
                {/*boutons*/}
                <button type="submit" className="btn btn-primary">
                    {id?'Modifier':'Ajouter'}
                </button>
                <button type="button" className="btn btn-secondary ms-2" onClick={()=>navigate('/trainees')}>Annuler</button>
            </form>
        </div>
    );
}

