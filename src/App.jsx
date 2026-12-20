import { Routes, Route } from 'react-router-dom';
import GroupsPage from './pages/GroupsPage';
import GroupFormPage from './pages/GroupFormPage';

export default function App() {
  return (
    <Routes>
      <Route path="/groups" element={<GroupsPage />} />
      <Route path="/groups/new" element={<GroupFormPage />} />
      <Route path="/groups/:id/edit" element={<GroupFormPage />} />
    </Routes>
  );
}