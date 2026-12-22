import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { fetchTrainees, selectTraineeById } from "../features/trainees/traineesSlice";
import { useEffect } from "react";

export default function TraineeDetailsPage(){
    const{id}=useParams();
    const dispatch=useDispatch();
    const trainee=useSelector((state)=>selectTraineeById(state,id));
    const status=useSelector((state)=>state.trainees.status);
    const error=useSelector((state)=>state.trainees.error);
    //charger les stagrs
    useEffect(()=>{
        if(status==='idle'){
            dispatch(fetchTrainees());
        }
    },[status,dispatch]);
    if(status==='loading'){
        return <p className="container mt-4">Chargement...</p>;
    }
    if(error){
        return <p className="alert alert-danger">{error}</p>;
    }
    if(!trainee){
        return <p className="container py-4">Stagiaire introuvable.</p>
    }return(
        <div className="container py-4">
            <h2 className="mb-4">
                Details du stagiaire
            </h2>
            <div className="card p-4">
                <p><strong>CEF:</strong>{trainee.cef}</p>
                <p><strong>Nom:</strong>{trainee.nom}</p>
                <p><strong>Prenom:</strong>{trainee.prenom}</p>
                <p><strong>Date de naissance:</strong>{trainee.dateNaissance}</p>
                <p><strong>Group:</strong>{trainee.groupId}</p>
                <div className="mt-3">
                    <Link to="/trainees" className="btn btn-secondary">Retour</Link>
                </div>
            </div>
        </div>
    )
}