import { useEffect, useRef } from 'react';
import useForm from '../../hooks/useForm';

const emptyModule = { code: '', intitule: '', coefficient: '1', masseHoraire: '' };

export default function ModuleForm({ initialValues = emptyModule, onSubmit, onCancel, submitLabel }) {
  const validate = (values) => {
    const errors = {};
    if (!/^M\d{3}$/i.test(values.code.trim())) errors.code = 'Format attendu : M + 3 chiffres (ex. M201).';
    if (values.intitule.trim().length < 3) errors.intitule = "L'intitulé doit contenir au moins 3 caractères.";
    const coef = Number(values.coefficient);
    if (!(coef >= 1 && coef <= 5)) errors.coefficient = 'Le coefficient doit être entre 1 et 5.';
    if (!(Number(values.masseHoraire) > 0)) errors.masseHoraire = 'La masse horaire doit être un nombre positif.';
    return errors;
  };

  const { values, errors, handleChange, validateForm, reset } = useForm(initialValues, validate);

  const codeRef = useRef(null);
  useEffect(() => {
    codeRef.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    onSubmit({
      ...values,
      code: values.code.trim().toUpperCase(),
      intitule: values.intitule.trim(),
      coefficient: Number(values.coefficient),
      masseHoraire: Number(values.masseHoraire),
    });
  };

  // Petite fonction pour éviter de répéter le même code pour chaque champ
  const field = (name, label, type = 'text') => (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <input
        ref={name === 'code' ? codeRef : null}
        type={type}
        name={name}
        value={values[name]}
        onChange={handleChange}
        className={`form-control ${errors[name] ? 'is-invalid' : ''}`}
      />
      <div className="invalid-feedback">{errors[name]}</div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="card card-body" style={{ maxWidth: 500 }}>
      {field('code', 'Code du module')}
      {field('intitule', 'Intitulé')}
      {field('coefficient', 'Coefficient', 'number')}
      {field('masseHoraire', 'Masse horaire (heures)', 'number')}

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">{submitLabel}</button>
        <button type="button" className="btn btn-outline-secondary" onClick={reset}>Réinitialiser</button>
        <button type="button" className="btn btn-link ms-auto" onClick={onCancel}>Annuler</button>
      </div>
    </form>
  );
}