import { Routes, Route } from 'react-router-dom';
import GroupsPage from './pages/GroupsPage';
import TraineesPage from './pages/TraineesPage';
import TraineeForm from './features/trainees/TraineeForm';
import TraineeDetailsPage from './pages/TraineeDetailsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/groups" element={<GroupsPage />} />
      <Route path="/trainees" element={<TraineesPage/>}/>
      <Route path="/trainees/new" element={<TraineeForm/>}/>
      <Route path="/trainees/:id/edit" element={<TraineeForm/>}/>
      <Route path="/trainees/:id" element={<TraineeDetailsPage/>}/>
      <Route path="*" element={<h2>Page introuvable--404</h2>}/>
    </Routes>
  );
}