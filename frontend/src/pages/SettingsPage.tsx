import { Settings } from 'lucide-react';

export function SettingsPage() {
  return (
    <div className="empty-state" style={{ marginTop: 60 }}>
      <Settings size={48} style={{ opacity: 0.3 }} />
      <h3>Settings</h3>
      <p>Workspace settings will be available here in a future step.</p>
    </div>
  );
}
