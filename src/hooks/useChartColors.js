import { useTheme } from '../context/ThemeContext';

export function useChartColors() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return {
    accent: isDark ? '#34D399' : '#00875A',
    accentLight: isDark ? 'rgba(52, 211, 153, 0.15)' : 'rgba(0, 135, 90, 0.15)',
    secondary: isDark ? '#60A5FA' : '#0052CC',
    text: isDark ? '#9CA3AF' : '#6B778C',
    grid: isDark ? '#374151' : '#E8EAED',
    tooltipBg: isDark ? '#1F2937' : '#FFFFFF',
    tooltipBorder: isDark ? '#374151' : '#DFE1E6',
  };
}
