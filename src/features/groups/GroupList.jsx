import { Link } from 'react-router-dom';

export default function GroupList({ groups, onDelete }) {
  // Rendu conditionnel : message si la liste est vide
  if (groups.length === 0) {
    return <p className="text-muted">Aucun groupe trouvé.</p>;
  }

  return (
    <table className="table table-hover align-middle">
      <thead>
        <tr>
          <th>Code</th>
          <th>Filière</th>
          <th>Année</th>
          <th className="text-end">Actions</th>
        </tr>
      </thead>
      <tbody>
        {groups.map((group) => (
          <tr key={group.id}>
            <td>
              <span className="badge text-bg-primary">{group.code}</span>
            </td>
            <td>{group.filiere}</td>
            <td>{group.annee === 1 ? '1ère année' : `${group.annee}ème année`}</td>
            <td className="text-end">
              <Link to={`/groups/${group.id}/edit`} className="btn btn-sm btn-outline-primary me-2">
                Modifier
              </Link>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => onDelete(group.id)}
              >
                Supprimer
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}