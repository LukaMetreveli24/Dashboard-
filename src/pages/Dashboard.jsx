import {
  AreaChart,
  Area,
  BarChart,
  Bar,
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
import { stats, userGrowthData, revenueData, activityData, users, recentActivity } from '../data/mockData';
import tableStyles from '../components/DataTable.module.css';
import styles from './Dashboard.module.css';

const userColumns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  {
    key: 'role',
    label: 'Role',
    sortable: true,
    filterable: true,
    filterOptions: ['Admin', 'Manager', 'Editor', 'Viewer'],
    render: (val) => <span className={tableStyles.roleBadge}>{val}</span>,
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    filterable: true,
    filterOptions: ['Active', 'Inactive', 'Pending'],
    render: (val) => (
      <span
        className={`${tableStyles.statusBadge} ${
          val === 'Active'
            ? tableStyles.statusActive
            : val === 'Pending'
              ? tableStyles.statusPending
              : tableStyles.statusInactive
        }`}
      >
        {val}
      </span>
    ),
  },
];

export default function Dashboard() {
  const colors = useChartColors();

  const tooltipStyle = {
    backgroundColor: colors.tooltipBg,
    border: `1px solid ${colors.tooltipBorder}`,
    borderRadius: '8px',
    fontSize: '13px',
    color: colors.text,
  };

  return (
    <div className={styles.page}>
      <div className={styles.stats}>
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className={styles.charts}>
        <ChartCard title="User Growth" subtitle="Monthly active users">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={userGrowthData}>
              <defs>
                <linearGradient id="userGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={colors.accent} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={colors.accent} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
              <XAxis dataKey="month" tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area
                type="monotone"
                dataKey="users"
                stroke={colors.accent}
                strokeWidth={2}
                fill="url(#userGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Revenue vs Expenses" subtitle="Monthly financial overview">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
              <XAxis dataKey="month" tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '13px', color: colors.text }} />
              <Bar dataKey="revenue" fill={colors.accent} radius={[4, 4, 0, 0]} name="Revenue" />
              <Bar dataKey="expenses" fill={colors.secondary} radius={[4, 4, 0, 0]} name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Weekly Activity" subtitle="Logins and user actions">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
              <XAxis dataKey="day" tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '13px', color: colors.text }} />
              <Bar dataKey="logins" fill={colors.accent} radius={[4, 4, 0, 0]} name="Logins" />
              <Bar dataKey="actions" fill={colors.secondary} radius={[4, 4, 0, 0]} name="Actions" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className={styles.bottom}>
        <div className={styles.tableSection}>
          <h2 className={styles.sectionTitle}>Recent Users</h2>
          <DataTable columns={userColumns} data={users.slice(0, 6)} searchPlaceholder="Search users..." />
        </div>

        <div className={styles.activitySection}>
          <h2 className={styles.sectionTitle}>Recent Activity</h2>
          <div className={styles.activityList}>
            {recentActivity.map((item) => (
              <div key={item.id} className={styles.activityItem}>
                <div className={styles.activityDot} />
                <div className={styles.activityContent}>
                  <p className={styles.activityText}>
                    <strong>{item.user}</strong> {item.action}
                  </p>
                  <span className={styles.activityTime}>{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
