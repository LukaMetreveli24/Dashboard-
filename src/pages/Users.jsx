import DataTable from '../components/DataTable';
import { users } from '../data/mockData';
import tableStyles from '../components/DataTable.module.css';
import styles from './Page.module.css';

const columns = [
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
    key: 'department',
    label: 'Department',
    sortable: true,
    filterable: true,
    filterOptions: ['Engineering', 'Sales', 'Marketing', 'Support', 'HR', 'Finance'],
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
  { key: 'joined', label: 'Joined', sortable: true },
];

export default function Users() {
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <p className={styles.description}>
            Manage team members, roles, and access permissions.
          </p>
        </div>
      </div>
      <DataTable columns={columns} data={users} searchPlaceholder="Search by name or email..." />
    </div>
  );
}
