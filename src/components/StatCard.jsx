import { TrendingUp, TrendingDown } from 'lucide-react';
import styles from './StatCard.module.css';

export default function StatCard({ label, value, change, trend }) {
  const isUp = trend === 'up';

  return (
    <div className={styles.card}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
      <div className={`${styles.change} ${isUp ? styles.up : styles.down}`}>
        {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        <span>{change}</span>
        <span className={styles.period}>vs last month</span>
      </div>
    </div>
  );
}
