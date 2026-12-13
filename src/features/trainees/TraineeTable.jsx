export default function TraineeTable({trainees,onDelete}){
    //massage si la liste est vide
    if(trainees.length===0){
        return <p className="text-muted">Aucun stagiaira trouve.</p>;
    }
    return(
        <table className="table table-hover align-middle">
            <thead>
                <tr>
                    <th>CEF</th>
                    <th>Nom</th>
                    <th>Prenom</th>
                    <th>Date de naissance</th>
                    <th>Groupe</th>
                    <th className="text-end">Actions</th>
                </tr>
            </thead>
            <tbody>
                {trainees.map((trainee)=>(
                    <tr key={trainee.id}>
                        <td>
                            <span className="badge text-bg-primary">{trainee.cef}</span>
                        </td>
                        <td>{trainee.nom}</td>
                        <td>{trainee.prenom}</td>
                        <td>{trainee.dateNaissance}</td>
                        <td>{trainee.groupId}</td>
                        <td className="text-end"><button className="btn btn-sm btn-outline-danger"
                        onClick={()=>onDelete(trainee.id)}>Supprimer</button></td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
