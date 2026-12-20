import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import GroupsPage from './pages/GroupsPage';
import GroupFormPage from './pages/GroupFormPage';
import NotFoundPage from './pages/NotFoundPage';
import ModulesPage from './pages/ModulesPage';
import ModuleFormPage from './pages/ModuleFormPage';
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/groups" element={<GroupsPage />} />
        <Route path="/groups/new" element={<GroupFormPage />} />
        <Route path="/groups/:id/edit" element={<GroupFormPage />} />
        <Route path="/modules" element={<ModulesPage />} />
<Route path="/modules/new" element={<ModuleFormPage />} />
<Route path="/modules/:id/edit" element={<ModuleFormPage />} />
        {/* Page 404 : toutes les adresses inconnues */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}