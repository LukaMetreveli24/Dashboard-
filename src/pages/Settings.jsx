import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Bell, Shield, Globe } from 'lucide-react';
import styles from './Page.module.css';
import pageStyles from './Settings.module.css';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.page}>
      <p className={styles.description}>Configure your dashboard preferences and account settings.</p>

      <div className={pageStyles.sections}>
        <section className={pageStyles.section}>
          <div className={pageStyles.sectionHeader}>
            <Moon size={20} />
            <div>
              <h3>Appearance</h3>
              <p>Customize how the dashboard looks</p>
            </div>
          </div>
          <div className={pageStyles.options}>
            <button
              className={`${pageStyles.themeOption} ${theme === 'light' ? pageStyles.active : ''}`}
              onClick={() => theme !== 'light' && toggleTheme()}
            >
              <Sun size={20} />
              <span>Light Mode</span>
            </button>
            <button
              className={`${pageStyles.themeOption} ${theme === 'dark' ? pageStyles.active : ''}`}
              onClick={() => theme !== 'dark' && toggleTheme()}
            >
              <Moon size={20} />
              <span>Dark Mode</span>
            </button>
          </div>
        </section>

        <section className={pageStyles.section}>
          <div className={pageStyles.sectionHeader}>
            <Bell size={20} />
            <div>
              <h3>Notifications</h3>
              <p>Manage alert preferences</p>
            </div>
          </div>
          <div className={pageStyles.toggleList}>
            <label className={pageStyles.toggleItem}>
              <span>Email notifications</span>
              <input type="checkbox" defaultChecked />
            </label>
            <label className={pageStyles.toggleItem}>
              <span>Push notifications</span>
              <input type="checkbox" defaultChecked />
            </label>
            <label className={pageStyles.toggleItem}>
              <span>Weekly reports</span>
              <input type="checkbox" />
            </label>
          </div>
        </section>

        <section className={pageStyles.section}>
          <div className={pageStyles.sectionHeader}>
            <Shield size={20} />
            <div>
              <h3>Security</h3>
              <p>Account security settings</p>
            </div>
          </div>
          <div className={pageStyles.toggleList}>
            <label className={pageStyles.toggleItem}>
              <span>Two-factor authentication</span>
              <input type="checkbox" defaultChecked />
            </label>
            <label className={pageStyles.toggleItem}>
              <span>Session timeout (30 min)</span>
              <input type="checkbox" defaultChecked />
            </label>
          </div>
        </section>

        <section className={pageStyles.section}>
          <div className={pageStyles.sectionHeader}>
            <Globe size={20} />
            <div>
              <h3>Regional</h3>
              <p>Language and timezone</p>
            </div>
          </div>
          <div className={pageStyles.selectList}>
            <div className={pageStyles.selectItem}>
              <label htmlFor="language">Language</label>
              <select id="language" defaultValue="en">
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
              </select>
            </div>
            <div className={pageStyles.selectItem}>
              <label htmlFor="timezone">Timezone</label>
              <select id="timezone" defaultValue="utc">
                <option value="utc">UTC</option>
                <option value="est">Eastern Time</option>
                <option value="pst">Pacific Time</option>
              </select>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
