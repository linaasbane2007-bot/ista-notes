import { Link, useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="container py-5 text-center">
      <h1 className="display-1 fw-bold">404</h1>
      <p className="lead">Cette page n'existe pas.</p>
      <button className="btn btn-outline-secondary me-2" onClick={() => navigate(-1)}>
        ← Retour
      </button>
      <Link to="/" className="btn btn-primary">Accueil</Link>
    </div>
  );
}