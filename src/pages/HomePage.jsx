import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="container py-4">
      <h2>Bienvenue sur ISTA Notes</h2>
      <p className="text-muted">Gestion des stagiaires, des modules et des notes.</p>
      <div className="d-flex gap-2">
        <Link to="/groups" className="btn btn-primary">Voir les groupes</Link>
        <Link to="/modules" className="btn btn-outline-primary">Voir les modules</Link>
      </div>
    </div>
  );
}