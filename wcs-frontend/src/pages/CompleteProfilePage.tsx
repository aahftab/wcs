import { useNavigate } from 'react-router-dom';
import StudentProfileForm from '../components/StudentProfileForm';
import { useAuthStore } from '../store/authStore';

const CompleteProfilePage = () => {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const handleCompleted = () => {
    navigate('/student/dashboard', { replace: true });
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6 dark:bg-slate-950">
      <div className="w-full max-w-md">
        <div className="mb-4 flex justify-end">
          <button
            onClick={handleLogout}
            className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            Logout
          </button>
        </div>
        <StudentProfileForm onCompleted={handleCompleted} />
      </div>
    </main>
  );
};

export default CompleteProfilePage;
