import { Routes, Route } from 'react-router-dom';
import GroupsPage from './pages/GroupsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/groups" element={<GroupsPage />} />
    </Routes>
  );
}