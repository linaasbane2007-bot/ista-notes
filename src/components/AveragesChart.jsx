import { useSelector } from 'react-redux';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { selectRanking } from '../features/grades/selectors';

export default function AveragesChart() {
  const ranking = useSelector(selectRanking);
  const data = ranking.map((r) => ({ name: r.name, moyenne: Number(r.average.toFixed(2)) }));
  return (
    <div>
      <h2>Moyennes des stagiaires</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis domain={[0, 20]} />
          <Tooltip />
          <Bar dataKey="moyenne" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}