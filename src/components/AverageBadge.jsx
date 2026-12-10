import { getMention } from '../features/grades/selectors';

const COLORS = {
  'Très bien': '#16a34a',
  'Bien': '#65a30d',
  'Assez bien': '#ca8a04',
  'Passable': '#ea580c',
  'Insuffisant': '#dc2626',
  '—': '#6b7280',
};

export default function AverageBadge({ value }) {
  const mention = getMention(value);
  const text = value === null || value === undefined ? '—' : value.toFixed(2);
  return (
    <span style={{ background: COLORS[mention], color: '#fff', padding: '2px 10px', borderRadius: 12 }}>
      {text} · {mention}
    </span>
  );
}