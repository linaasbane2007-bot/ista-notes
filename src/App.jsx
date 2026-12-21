import { Routes, Route } from 'react-router-dom';
import GroupsPage from './pages/GroupsPage';
import TraineesPage from './pages/TraineesPage';

export default function App() {
  return (
    <Routes>
      <Route path="/groups" element={<GroupsPage />} />
      <Route path="/trainees" element={<TraineesPage/>}/>
    </Routes>
  );
}