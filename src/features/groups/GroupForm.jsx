import { useEffect, useRef } from 'react';
import useForm from '../../hooks/useForm';

const emptyGroup = { code: '', filiere: '', annee: '1' };

export default function GroupForm({ initialValues = emptyGroup, onSubmit, onCancel, submitLabel }) {
  // Règles de validation
  const validate = (values) => {
    const errors = {};
    if (!values.code.trim()) {
      errors.code = 'Le code est obligatoire.';
    } else if (!/^[A-Za-z]+\d{3}$/.test(values.code.trim())) {
      errors.code = 'Format attendu : lettres + 3 chiffres (ex. DEV101).';
    }
    if (!values.filiere) {
      errors.filiere = 'Choisissez une filière.';
    }
    return errors;
  };

  const { values, errors, handleChange, validateForm, reset } = useForm(initialValues, validate);

  // useRef : mettre le curseur dans le premier champ à l'ouverture
  const codeRef = useRef(null);
  useEffect(() => {
    codeRef.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault(); // empêche le rechargement de la page
    if (!validateForm()) return;
    onSubmit({
      ...values,
      code: values.code.trim().toUpperCase(),
      annee: Number(values.annee),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card card-body" style={{ maxWidth: 500 }}>
      <div className="mb-3">
        <label className="form-label">Code du groupe</label>
        <input
          ref={codeRef}
          name="code"
          value={values.code}
          onChange={handleChange}
          className={`form-control ${errors.code ? 'is-invalid' : ''}`}
          placeholder="DEV101"
        />
        <div className="invalid-feedback">{errors.code}</div>
      </div>

      <div className="mb-3">
        <label className="form-label">Filière</label>
        <select
          name="filiere"
          value={values.filiere}
          onChange={handleChange}
          className={`form-select ${errors.filiere ? 'is-invalid' : ''}`}
        >
          <option value="">-- Choisir --</option>
          <option value="Développement Digital">Développement Digital</option>
          <option value="Développement Full Stack">Développement Full Stack</option>
          <option value="Infrastructure Digitale">Infrastructure Digitale</option>
        </select>
        <div className="invalid-feedback">{errors.filiere}</div>
      </div>

      <div className="mb-3">
        <label className="form-label">Année</label>
        <select name="annee" value={values.annee} onChange={handleChange} className="form-select">
          <option value="1">1ère année</option>
          <option value="2">2ème année</option>
        </select>
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">{submitLabel}</button>
        <button type="button" className="btn btn-outline-secondary" onClick={reset}>
          Réinitialiser
        </button>
        <button type="button" className="btn btn-link ms-auto" onClick={onCancel}>
          Annuler
        </button>
      </div>
    </form>
  );
}