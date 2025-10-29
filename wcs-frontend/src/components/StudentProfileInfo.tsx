import { useAuthStore } from '../store/authStore';

const StudentProfileInfo = () => {
  const studentProfile = useAuthStore((state) => state.studentProfile);
  const user = useAuthStore((state) => state.user);

  if (!studentProfile) {
    return null;
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-4 text-xl font-semibold text-slate-900 dark:text-slate-100">Profile Information</h2>
      <div className="space-y-3">
        <div>
          <label className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Username
          </label>
          <p className="mt-1 text-sm text-slate-900 dark:text-slate-100">{user?.username}</p>
        </div>
        <div>
          <label className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Name
          </label>
          <p className="mt-1 text-sm text-slate-900 dark:text-slate-100">{studentProfile.name}</p>
        </div>
        <div>
          <label className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Enrollment Number
          </label>
          <p className="mt-1 text-sm text-slate-900 dark:text-slate-100">{studentProfile.enrollment_no}</p>
        </div>
        <div>
          <label className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Department
          </label>
          <p className="mt-1 text-sm text-slate-900 dark:text-slate-100">{studentProfile.department.name}</p>
        </div>
        <div>
          <label className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Hall of Residence
          </label>
          <p className="mt-1 text-sm text-slate-900 dark:text-slate-100">{studentProfile.hall.name}</p>
        </div>
      </div>
    </div>
  );
};

export default StudentProfileInfo;
