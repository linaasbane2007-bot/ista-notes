import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: '🏠 Accueil' },
  { to: '/groups', label: '👥 Groupes' },
  { to: '/modules', label: '📚 Modules' },
  { to: '/trainees', label: '🎓 Stagiaires' },
  { to: '/grades', label: '📝 Notes' },
];

export default function Sidebar() {
  return (
    <nav className="p-3">
      <h4 className="mb-4">ISTA Notes</h4>
      <ul className="nav nav-pills flex-column gap-1">
        {links.map((link) => (
          <li className="nav-item" key={link.to}>
            <NavLink
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => 'nav-link' + (isActive ? ' active' : ' text-dark')}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}