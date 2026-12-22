import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteTrainee, fetchTrainees, selectAllTrainees } from "../features/trainees/traineesSlice";
import TraineeTable from "../features/trainees/TraineeTable";
import { Link } from "react-router-dom";
import { fetchGroups } from "../features/groups/groupsSlice";

export default function TraineesPage(){
    const dispatch=useDispatch();
    const trainees=useSelector(selectAllTrainees);
    const status=useSelector((state)=>state.trainees.status);
    const groupsStatus=useSelector((state)=>state.groups.status);
    const error=useSelector((state)=>state.trainees.error);
    //charger stagiares
    useEffect(()=>{
        if(status==='idle'){
            dispatch(fetchTrainees());
        }
        if(groupsStatus==='idle'){
            dispatch(fetchGroups());
        }
    },[status,groupsStatus,dispatch]);
    //supprimer stagiares
    const handleDelete=(id)=>{
        if(window.confirm('supprimer ce stagiaire?')){
            dispatch(deleteTrainee(id));
        }
    };
    return(
        <div className="container py-4">
            <h2 className="mb-3">gestion des stagiaires</h2>
            <div className="mb-3">
                <Link to="/trainees/new" className="btn btn-primary">Ajouter un stagiaire</Link>
            </div>
            {status==='loading'&& <p>chargement...</p>}
            {error &&(
                <div className="alert alert-danger">{error}</div>
            )}
            {status==='succeeded'&&(
                <TraineeTable
                trainees={trainees}
                onDelete={handleDelete}
                />
            )}
        </div>
    )
}