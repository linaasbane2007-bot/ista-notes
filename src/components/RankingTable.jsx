import { useSelector } from 'react-redux';
import { selectRanking } from '../features/grades/selectors';
import AverageBadge from './AverageBadge';

export default function RankingTable() {
  const ranking = useSelector(selectRanking);
  return (
    <div>
      <h2>Classement</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Rang</th>
            <th>Stagiaire</th>
            <th>Moyenne générale</th>
          </tr>
        </thead>
        <tbody>
          {ranking.map((r) => (
            <tr key={r.traineeId}>
              <td>{r.rank}</td>
              <td>{r.name}</td>
              <td>
                <AverageBadge value={r.average} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}