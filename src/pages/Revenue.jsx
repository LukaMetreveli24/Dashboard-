import {
  AreaChart,
  Area,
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
import { revenueData } from '../data/mockData';
import styles from './Page.module.css';
import pageStyles from './Revenue.module.css';

const revenueStats = [
  { label: 'Total Revenue', value: '$484,290', change: '+18.3%', trend: 'up' },
  { label: 'Net Profit', value: '$173,290', change: '+22.1%', trend: 'up' },
  { label: 'Avg. Order Value', value: '$127.50', change: '+5.4%', trend: 'up' },
  { label: 'Refund Rate', value: '1.8%', change: '-0.3%', trend: 'down' },
];

export default function Revenue() {
  const colors = useChartColors();

  const tooltipStyle = {
    backgroundColor: colors.tooltipBg,
    border: `1px solid ${colors.tooltipBorder}`,
    borderRadius: '8px',
    fontSize: '13px',
  };

  const profitData = revenueData.map((d) => ({
    ...d,
    profit: d.revenue - d.expenses,
  }));

  return (
    <div className={styles.page}>
      <p className={styles.description}>Track revenue, expenses, and profit margins over time.</p>

      <div className={pageStyles.stats}>
        {revenueStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className={pageStyles.charts}>
        <ChartCard title="Revenue Trend" subtitle="Monthly revenue growth">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={colors.accent} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={colors.accent} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
              <XAxis dataKey="month" tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="revenue" stroke={colors.accent} strokeWidth={2} fill="url(#revenueGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Profit Margin" subtitle="Revenue minus expenses">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={profitData}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
              <XAxis dataKey="month" tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="profit" stroke={colors.accent} strokeWidth={2} dot={{ fill: colors.accent }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Revenue vs Expenses" subtitle="Side-by-side comparison">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
              <XAxis dataKey="month" tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: colors.text, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '13px' }} />
              <Bar dataKey="revenue" fill={colors.accent} radius={[4, 4, 0, 0]} name="Revenue" />
              <Bar dataKey="expenses" fill={colors.secondary} radius={[4, 4, 0, 0]} name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
