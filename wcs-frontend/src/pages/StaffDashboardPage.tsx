import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ApplicationDetailsModal from '../components/ApplicationDetailsModal.tsx';
import ApplicationQueue, { type QueueApplication } from '../components/ApplicationQueue.tsx';
import { useAuthStore, type AuthState } from '../store/authStore';

const StaffDashboardPage = () => {
  const user = useAuthStore((state: AuthState) => state.user);
  const logout = useAuthStore((state: AuthState) => state.logout);
  const [selectedApplication, setSelectedApplication] = useState<QueueApplication | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const navigate = useNavigate();

  const handleActionComplete = () => {
    setRefreshKey((value: number) => value + 1);
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <main className="min-h-screen bg-slate-100 p-6 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">Staff Dashboard</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Review and process WiFi continuation applications routed to your office.
            </p>
            {user ? (
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Signed in as {user.username} · Role: {user.role.replace('_', ' ')}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Log out
          </button>
        </header>
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <ApplicationQueue
            refreshKey={refreshKey}
            onSelect={(application: QueueApplication) => setSelectedApplication(application)}
          />
        </section>
        <ApplicationDetailsModal
          application={selectedApplication}
          onClose={() => setSelectedApplication(null)}
          onActionComplete={handleActionComplete}
        />
      </div>
    </main>
  );
};

export default StaffDashboardPage;
