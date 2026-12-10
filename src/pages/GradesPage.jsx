import GradeSheet from '../components/GradeSheet';
import RankingTable from '../components/RankingTable';
import AveragesChart from '../components/AveragesChart';

export default function GradesPage() {
  return (
    <div className="container">
      <GradeSheet />
      <RankingTable />
      <AveragesChart />
    </div>
  );
}