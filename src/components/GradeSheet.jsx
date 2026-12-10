import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGrades, fetchReferences, addGrade, patchGrade } from '../features/grades/gradesSlice';
import { calcAverage } from '../hooks/useAverage';
import AverageBadge from './AverageBadge';

const FIELDS = ['cc1', 'cc2', 'efm'];

export default function GradeSheet() {
  const dispatch = useDispatch();
  const trainees = useSelector((state) => state.grades.trainees);
  const modules = useSelector((state) => state.grades.modules);
  const grades = useSelector((state) => state.grades.items);
  const [moduleId, setModuleId] = useState(null);
  const currentModule = moduleId ?? modules[0]?.id;

  useEffect(() => {
    dispatch(fetchReferences());
    dispatch(fetchGrades());
  }, [dispatch]);

  const rows = useMemo(
    () =>
      trainees.map((trainee) => ({
        trainee,
        grade: grades.find((g) => g.traineeId === trainee.id && g.moduleId === currentModule),
      })),
    [trainees, grades, currentModule]
  );

  // Sauvegarde quand on quitte la case
  const handleBlur = useCallback(
    (trainee, grade, field, raw) => {
      const value = raw === '' ? null : Math.min(20, Math.max(0, Number(raw)));
      if (grade) {
        if (grade[field] === value) return;
        dispatch(patchGrade({ id: grade.id, changes: { [field]: value } }));
      } else if (value !== null) {
        dispatch(
          addGrade({ traineeId: trainee.id, moduleId: currentModule, cc1: null, cc2: null, efm: null, [field]: value })
        );
      }
    },
    [dispatch, currentModule]
  );

  return (
    <div>
      <style>{`@media print { .no-print { display: none; } }`}</style>
      <h2>Saisie des notes</h2>
      <div className="no-print" style={{ marginBottom: 10 }}>
        <select value={currentModule ?? ''} onChange={(e) => setModuleId(Number(e.target.value))}>
          {modules.map((m) => (
            <option key={m.id} value={m.id}>
              {m.code} - {m.intitule}
            </option>
          ))}
        </select>{' '}
        <button onClick={() => window.print()}>Imprimer le relevé</button>
      </div>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Stagiaire</th>
            <th>CC1</th>
            <th>CC2</th>
            <th>EFM</th>
            <th>Moyenne</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ trainee, grade }) => (
            <tr key={trainee.id}>
              <td>{trainee.nom} {trainee.prenom}</td>
              {FIELDS.map((f) => (
                <td key={`${f}-${grade?.id ?? 'new'}-${currentModule}`}>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    step="0.25"
                    defaultValue={grade?.[f] ?? ''}
                    onBlur={(e) => handleBlur(trainee, grade, f, e.target.value)}
                    style={{ width: 80 }}
                  />
                </td>
              ))}
              <td>
                <AverageBadge value={calcAverage(grade)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}