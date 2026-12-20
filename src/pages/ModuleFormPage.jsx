import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { addModule, updateModule, fetchModules, selectModuleById } from '../features/modules/modulesSlice';
import ModuleForm from '../features/modules/ModuleForm';

export default function ModuleFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const status = useSelector((state) => state.modules.status);
  const module = useSelector((state) => selectModuleById(state, id));

  useEffect(() => {
    if (status === 'idle') dispatch(fetchModules());
  }, [status, dispatch]);

  const handleSubmit = async (data) => {
    if (isEdit) {
      await dispatch(updateModule({ ...data, id: module.id }));
    } else {
      await dispatch(addModule(data));
    }
    navigate('/modules');
  };

  if (isEdit && status !== 'succeeded') return <p className="container py-4">Chargement...</p>;
  if (isEdit && !module) return <p className="container py-4">Module introuvable.</p>;

  return (
    <div className="container py-4">
      <h2 className="mb-3">{isEdit ? `Modifier ${module.code}` : 'Nouveau module'}</h2>
      <ModuleForm
        initialValues={
          isEdit
            ? { ...module, coefficient: String(module.coefficient), masseHoraire: String(module.masseHoraire ?? '') }
            : undefined
        }
        onSubmit={handleSubmit}
        onCancel={() => navigate('/modules')}
        submitLabel={isEdit ? 'Enregistrer' : 'Ajouter'}
      />
    </div>
  );
}