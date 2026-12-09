import { Plus, LogOut, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { NotificationDropdown } from '../notification/NotificationDropdown';

interface TopBarProps {
  title: string;
  subtitle?: string;
  onCreateTask?: () => void;
}

export function TopBar({ title, subtitle, onCreateTask }: TopBarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const canCreateTask = user?.role === 'SUPER_ADMIN' || user?.role === 'ADMIN' || user?.role === 'DEPARTMENT_HEAD';

  return (
    <header className="topbar">
      {/* Page title */}
      <div className="topbar-title">
        <h1>{title}</h1>
        {subtitle && <div className="topbar-subtitle">{subtitle}</div>}
      </div>

      {/* Actions */}
      <div className="topbar-actions">
        {/* Notification Bell */}
        <NotificationDropdown />

        {/* User Badge */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'var(--bg-input)', border: '1px solid var(--border)',
          borderRadius: 8, padding: '4px 10px', fontSize: 13
        }}>
          <User size={14} color="var(--accent)" />
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{user?.name}</span>
          <span style={{ fontSize: 10, padding: '1px 6px', borderRadius: 4, background: 'var(--accent)', color: 'white', fontWeight: 700 }}>
            {user?.role === 'SUPER_ADMIN' || user?.role === 'ADMIN' ? 'ADMIN' : user?.role === 'DEPARTMENT_HEAD' ? 'TEAM LEAD' : 'EMPLOYEE'}
          </span>
        </div>

        {/* Create Task (For Admins and Team Leads) */}
        {canCreateTask && (
          <button
            id="topbar-create-task-btn"
            className="topbar-create-btn"
            onClick={onCreateTask}
          >
            <Plus size={16} />
            New Task
          </button>
        )}

        {/* Logout */}
        <button
          id="topbar-logout-btn"
          className="topbar-btn"
          title="Sign out"
          onClick={handleLogout}
          style={{ color: '#ef4444' }}
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}
