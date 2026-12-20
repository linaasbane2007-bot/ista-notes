import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import GroupsPage from './pages/GroupsPage';
import GroupFormPage from './pages/GroupFormPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/groups" element={<GroupsPage />} />
        <Route path="/groups/new" element={<GroupFormPage />} />
        <Route path="/groups/:id/edit" element={<GroupFormPage />} />
        {/* Page 404 : toutes les adresses inconnues */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}