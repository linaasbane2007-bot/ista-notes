import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchModules, deleteModule, selectAllModules } from '../features/modules/modulesSlice';
import ModuleList from '../features/modules/ModuleList';

export default function ModulesPage() {
  const dispatch = useDispatch();
  const modules = useSelector(selectAllModules);
  const status = useSelector((state) => state.modules.status);
  const error = useSelector((state) => state.modules.error);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (status === 'idle') dispatch(fetchModules());
  }, [status, dispatch]);

  // useMemo : la liste filtrée n'est recalculée que si modules ou search changent
  const filteredModules = useMemo(() => {
    const q = search.toLowerCase();
    return modules.filter(
      (m) => m.code.toLowerCase().includes(q) || m.intitule.toLowerCase().includes(q)
    );
  }, [modules, search]);

  // useCallback : la fonction n'est pas recréée à chaque affichage
  const handleDelete = useCallback(
    (id) => {
      if (window.confirm('Supprimer ce module ?')) dispatch(deleteModule(id));
    },
    [dispatch]
  );

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="m-0">Modules</h2>
        <Link to="/modules/new" className="btn btn-primary">+ Nouveau module</Link>
      </div>

      <input
        className="form-control mb-3"
        placeholder="Rechercher par code ou intitulé..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {status === 'loading' && <p>Chargement...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {status === 'succeeded' && <ModuleList modules={filteredModules} onDelete={handleDelete} />}
    </div>
  );
}