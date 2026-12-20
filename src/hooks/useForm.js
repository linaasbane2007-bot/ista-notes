import { useState } from 'react';

// Hook personnalisé : gère les valeurs et les erreurs d'un formulaire
export default function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  // Appelée à chaque frappe dans un champ
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: undefined }); // efface l'erreur du champ
  };

  // Vérifie le formulaire : retourne true s'il n'y a pas d'erreur
  const validateForm = () => {
    const newErrors = validate(values);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Remet le formulaire à zéro
  const reset = () => {
    setValues(initialValues);
    setErrors({});
  };

  return { values, errors, handleChange, validateForm, reset };
}