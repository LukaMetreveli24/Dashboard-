import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useChartColors } from '../hooks/useChartColors';
import ChartCard from '../components/ChartCard';
import StatCard from '../components/StatCard';
import DataTable from '../components/DataTable';
import { activityData, recentActivity } from '../data/mockData';
import styles from './Page.module.css';
import pageStyles from './Activity.module.css';

const activityStats = [
  { label: 'Total Logins', value: '3,210', change: '+15.2%', trend: 'up' },
  { label: 'User Actions', value: '12,990', change: '+9.7%', trend: 'up' },
  { label: 'Avg. Session', value: '24m 30s', change: '+2.1%', trend: 'up' },
  { label: 'Bounce Rate', value: '32.4%', change: '-1.5%', trend: 'down' },
];

const activityColumns = [
  { key: 'user', label: 'User', sortable: true },
  { key: 'action', label: 'Action', sortable: true },
  {
    key: 'type',
    label: 'Type',
    sortable: true,
    filterable: true,
    filterOptions: ['edit', 'export', 'create', 'login', 'approve'],
    render: (val) => <span className={pageStyles.typeBadge}>{val}</span>,
  },
  { key: 'time', label: 'Time', sortable: true },
];

export default function Activity() {
  const colors = useChartColors();

  const tooltipStyle = {
    backgroundColor: colors.tooltipBg,
    border: `1px solid ${colors.tooltipBorder}`,
    borderRadius: '8px',
    fontSize: '13px',
  };

  return (
    <div className={styles.page}>
      <p className={styles.description}>Monitor user engagement, logins, and platform activity.</p>

      <div className={pageStyles.stats}>
        {activityStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className={pageStyles.charts}>
        <ChartCard title="Daily Logins" subtitle="User login activity this week">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
              <XAxis dataKey="day" tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="logins" fill={colors.accent} radius={[4, 4, 0, 0]} name="Logins" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="User Actions" subtitle="Platform interactions per day">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
              <XAxis dataKey="day" tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="actions" stroke={colors.accent} strokeWidth={2} dot={{ fill: colors.accent }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Combined Activity" subtitle="Logins and actions overview">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
              <XAxis dataKey="day" tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '13px' }} />
              <Bar dataKey="logins" fill={colors.accent} radius={[4, 4, 0, 0]} name="Logins" />
              <Bar dataKey="actions" fill={colors.secondary} radius={[4, 4, 0, 0]} name="Actions" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div>
        <h2 className={pageStyles.sectionTitle}>Activity Log</h2>
        <DataTable columns={activityColumns} data={recentActivity} searchPlaceholder="Search activity..." />
      </div>
    </div>
  );
}
