import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchGroups, deleteGroup, selectAllGroups } from '../features/groups/groupsSlice';
import GroupList from '../features/groups/GroupList';

export default function GroupsPage() {
  const dispatch = useDispatch();
  const groups = useSelector(selectAllGroups);
  const status = useSelector((state) => state.groups.status);
  const error = useSelector((state) => state.groups.error);

  // Charger les groupes au premier affichage
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchGroups());
    }
  }, [status, dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Supprimer ce groupe ?')) {
      dispatch(deleteGroup(id));
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="m-0">Groupes</h2>
        <Link to="/groups/new" className="btn btn-primary">+ Nouveau groupe</Link>
      </div>

      {status === 'loading' && <p>Chargement...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {status === 'succeeded' && <GroupList groups={groups} onDelete={handleDelete} />}
    </div>
  );
}