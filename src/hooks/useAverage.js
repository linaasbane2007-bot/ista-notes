import { useMemo } from 'react';

// Coefficients des notes d'un module (à adapter selon le formateur)
export const COEFS = { cc1: 1, cc2: 1, efm: 2 };

// Les notes vides sont ignorées. Retourne null s'il n'y a aucune note.
export function calcAverage(grade, coefs = COEFS) {
  if (!grade) return null;
  let sum = 0;
  let total = 0;
  for (const key of Object.keys(coefs)) {
    const value = grade[key];
    if (value !== null && value !== undefined && value !== '') {
      sum += Number(value) * coefs[key];
      total += coefs[key];
    }
  }
  return total ? sum / total : null;
}

export default function useAverage(grade, coefs = COEFS) {
  return useMemo(() => calcAverage(grade, coefs), [grade, coefs]);
}