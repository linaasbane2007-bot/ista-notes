import { Link } from 'react-router-dom';

export default function ModuleList({ modules, onDelete }) {
  if (modules.length === 0) {
    return <p className="text-muted">Aucun module trouvé.</p>;
  }

  return (
    <table className="table table-hover align-middle">
      <thead>
        <tr>
          <th>Code</th>
          <th>Intitulé</th>
          <th>Coefficient</th>
          <th>Masse horaire</th>
          <th className="text-end">Actions</th>
        </tr>
      </thead>
      <tbody>
        {modules.map((module) => (
          <tr key={module.id}>
            <td><span className="badge text-bg-secondary">{module.code}</span></td>
            <td>{module.intitule}</td>
            <td>{module.coefficient}</td>
            <td>{module.masseHoraire} h</td>
            <td className="text-end">
              <Link to={`/modules/${module.id}/edit`} className="btn btn-sm btn-outline-primary me-2">
                Modifier
              </Link>
              <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(module.id)}>
                Supprimer
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}