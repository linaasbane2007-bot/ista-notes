import { createSelector } from '@reduxjs/toolkit';
import { calcAverage } from '../../hooks/useAverage';

export const getMention = (avg) => {
  if (avg === null || avg === undefined) return '—';
  if (avg >= 16) return 'Très bien';
  if (avg >= 14) return 'Bien';
  if (avg >= 12) return 'Assez bien';
  if (avg >= 10) return 'Passable';
  return 'Insuffisant';
};

const selectGrades = (state) => state.grades.items;
const selectModules = (state) => state.grades.modules;
const selectTrainees = (state) => state.grades.trainees;

// Moyenne générale de chaque stagiaire, pondérée par le coefficient du module
export const selectAverages = createSelector(
  [selectGrades, selectModules, selectTrainees],
  (grades, modules, trainees) => {
    const coefOf = Object.fromEntries(modules.map((m) => [m.id, Number(m.coefficient) || 1]));
    return trainees.map((t) => {
      let sum = 0;
      let total = 0;
      grades
        .filter((g) => g.traineeId === t.id)
        .forEach((g) => {
          const avg = calcAverage(g);
          if (avg !== null) {
            const coef = coefOf[g.moduleId] ?? 1;
            sum += avg * coef;
            total += coef;
          }
        });
      return {
        traineeId: t.id,
        name: `${t.nom} ${t.prenom}`,
        average: total ? sum / total : null,
      };
    });
  }
);

// Classement trié par moyenne, avec rang et mention
export const selectRanking = createSelector([selectAverages], (list) =>
  list
    .filter((x) => x.average !== null)
    .sort((a, b) => b.average - a.average)
    .map((x, i) => ({ ...x, rank: i + 1, mention: getMention(x.average) }))
);