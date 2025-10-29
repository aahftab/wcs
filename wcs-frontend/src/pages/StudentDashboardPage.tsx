import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm.tsx';
import ApplicationStatusList from '../components/ApplicationStatusList.tsx';
import StudentProfileInfo from '../components/StudentProfileInfo.tsx';
import { useAuthStore } from '../store/authStore';

type StudentDashboardPageProps = {
  title?: string;
};

const StudentDashboardPage = ({ title = 'Student Dashboard' }: StudentDashboardPageProps) => {
  const [refreshKey, setRefreshKey] = useState(0);
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <main className="min-h-screen bg-slate-100 p-6 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl space-y-10">
        <header className="flex items-start justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">{title}</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Submit a new WiFi continuation request and track the progress of your existing applications.
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            Logout
          </button>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1fr,2fr]">
          {/* Left column - Profile */}
          <div className="space-y-6">
            <StudentProfileInfo />
          </div>

          {/* Right column - Application Form and Status */}
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="mb-4 text-xl font-semibold text-slate-900 dark:text-slate-100">New Application</h2>
              <ApplicationForm onSubmitted={() => setRefreshKey((value: number) => value + 1)} />
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="mb-4 text-xl font-semibold text-slate-900 dark:text-slate-100">My Applications</h2>
              <ApplicationStatusList refreshKey={refreshKey} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default StudentDashboardPage;
