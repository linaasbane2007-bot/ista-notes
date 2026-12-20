import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { addGroup, updateGroup, fetchGroups, selectGroupById } from '../features/groups/groupsSlice';
import GroupForm from '../features/groups/GroupForm';

// Une seule page pour l'ajout (/groups/new) et la modification (/groups/:id/edit)
export default function GroupFormPage() {
  const { id } = useParams();     // lit le :id dans l'URL
  const isEdit = Boolean(id);     // s'il y a un id, on est en modification
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const status = useSelector((state) => state.groups.status);
  const group = useSelector((state) => selectGroupById(state, id));

  // Si on arrive directement sur cette page, il faut charger les groupes
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchGroups());
    }
  }, [status, dispatch]);

  const handleSubmit = async (data) => {
    if (isEdit) {
      await dispatch(updateGroup({ ...data, id: group.id }));
    } else {
      await dispatch(addGroup(data));
    }
    navigate('/groups'); // navigation programmatique : retour à la liste
  };

  // En modification, on attend que les groupes soient chargés
  if (isEdit && status !== 'succeeded') {
    return <p className="container py-4">Chargement...</p>;
  }
  if (isEdit && !group) {
    return <p className="container py-4">Groupe introuvable.</p>;
  }

  return (
    <div className="container py-4">
      <h2 className="mb-3">{isEdit ? `Modifier ${group.code}` : 'Nouveau groupe'}</h2>
      <GroupForm
        initialValues={isEdit ? { ...group, annee: String(group.annee) } : undefined}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/groups')}
        submitLabel={isEdit ? 'Enregistrer' : 'Ajouter'}
      />
    </div>
  );
}