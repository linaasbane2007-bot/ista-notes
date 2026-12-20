import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

// Mise en page commune : menu à gauche + page à droite
export default function Layout() {
  return (
    <div className="d-md-flex min-vh-100">
      <aside className="bg-body-tertiary border-end" style={{ minWidth: 220 }}>
        <Sidebar />
      </aside>
      <main className="flex-grow-1">
        <Outlet />
      </main>
    </div>
  );
}