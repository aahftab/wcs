import { useEffect, useState } from 'react';
import api from '../api/client';
import { useAuthStore, type AuthState, type UserRole } from '../store/authStore';

export type QueueApplication = {
  application_id: number;
  status: string;
  submission_date: string;
  fee_receipt_url?: string | null;
  rejection_reason?: string | null;
  Student?: {
    student_id: number;
    name: string;
    enrollment_no: string;
    Hall?: { name: string } | null;
    Department?: { name: string } | null;
  };
};

type ApplicationQueueProps = {
  onSelect: (application: QueueApplication) => void;
  refreshKey: number;
};

const roleToQueueEndpoint: Record<UserRole, string | null> = {
  student: null,
  provost_staff: '/applications/provost/queue',
  provost_admin: '/applications/provost/queue',
  dept_staff: '/applications/department/queue',
  dept_admin: '/applications/department/queue',
  cc_staff: '/applications/cc/queue',
  cc_admin: '/applications/cc/queue',
};

const ApplicationQueue = ({ onSelect, refreshKey }: ApplicationQueueProps) => {
  const user = useAuthStore((state: AuthState) => state.user);
  const [applications, setApplications] = useState<QueueApplication[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadQueue = async () => {
      if (!user) {
        setApplications([]);
        return;
      }

      const role = user.role as UserRole;
      const endpoint = roleToQueueEndpoint[role];
      if (!endpoint) {
        setApplications([]);
        return;
      }

      setIsLoading(true);
      setError(null);
      try {
        const { data } = await api.get<{ applications: QueueApplication[] }>(endpoint);
        setApplications(data.applications ?? []);
      } catch (err) {
        setError('Failed to load application queue.');
      } finally {
        setIsLoading(false);
      }
    };

    loadQueue();
  }, [user, refreshKey]);

  if (!user) {
    return <p className="text-sm text-slate-500">No user information available.</p>;
  }

  const role = user.role as UserRole;
  if (!roleToQueueEndpoint[role]) {
    return <p className="text-sm text-slate-500">Your role does not have a queue view.</p>;
  }

  if (isLoading) {
    return <p className="text-sm text-slate-500">Loading queue…</p>;
  }

  if (error) {
    return <p className="text-sm text-rose-500">{error}</p>;
  }

  if (!applications.length) {
    return <p className="text-sm text-slate-500">No applications currently queued.</p>;
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
      <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
        <thead className="bg-slate-50 dark:bg-slate-900/60">
          <tr>
            <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Student
            </th>
            <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Department
            </th>
            <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Hall
            </th>
            <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Status
            </th>
            <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Submitted
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
          {applications.map((application) => (
            <tr
              key={application.application_id}
              className="cursor-pointer transition hover:bg-slate-100 dark:hover:bg-slate-800/60"
              onClick={() => onSelect(application)}
            >
              <td className="px-4 py-2 text-sm text-slate-700 dark:text-slate-200">
                <div className="font-semibold">{application.Student?.name ?? 'Unknown student'}</div>
                <div className="text-xs text-slate-500">{application.Student?.enrollment_no ?? '—'}</div>
              </td>
              <td className="px-4 py-2 text-sm text-slate-700 dark:text-slate-200">
                {application.Student?.Department?.name ?? '—'}
              </td>
              <td className="px-4 py-2 text-sm text-slate-700 dark:text-slate-200">
                {application.Student?.Hall?.name ?? '—'}
              </td>
              <td className="px-4 py-2 text-sm text-slate-700 dark:text-slate-200">{application.status}</td>
              <td className="px-4 py-2 text-sm text-slate-700 dark:text-slate-200">
                {new Date(application.submission_date).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationQueue;
