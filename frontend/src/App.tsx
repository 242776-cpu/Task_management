import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { RoleBasedHome } from './components/layout/RoleBasedHome';
import { TaskShowPage } from './pages/TaskShowPage';
import { DepartmentPage } from './pages/DepartmentPage';
import { SettingsPage } from './pages/SettingsPage';
import { TeamPage } from './pages/admin/TeamPage';
import { ProfilePage } from './pages/admin/ProfilePage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { CreateTaskModal } from './components/task/CreateTaskModal';
import { AuthProvider } from './context/AuthContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
});

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ErrorBoundary>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Protected Application Routes */}
              <Route element={<ProtectedRoute />}>
                <Route element={<AppLayout onCreateTask={() => setModalOpen(true)} />}>
                  <Route index element={<RoleBasedHome />} />
                  <Route path="tasks" element={<TaskShowPage />} />
                  <Route path="team" element={<TeamPage />} />
                  <Route path="profile" element={<ProfilePage />} />
                  <Route path="departments/:slug" element={<DepartmentPage />} />
                  <Route path="settings" element={<SettingsPage />} />
                </Route>
              </Route>
            </Routes>
            <CreateTaskModal open={modalOpen} onClose={() => setModalOpen(false)} />
          </BrowserRouter>
        </ErrorBoundary>
      </AuthProvider>
    </QueryClientProvider>
  );
}

