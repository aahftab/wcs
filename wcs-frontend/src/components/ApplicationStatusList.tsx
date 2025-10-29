import { useEffect, useState } from 'react';
import api from '../api/client';

export type StudentApplication = {
  application_id: number;
  submission_date: string;
  status: string;
  fee_receipt_url?: string | null;
  rejection_reason?: string | null;
};

type ApplicationStatusListProps = {
  refreshKey: number;
};

const ApplicationStatusList = ({ refreshKey }: ApplicationStatusListProps) => {
  const [applications, setApplications] = useState<StudentApplication[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadApplications = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const { data } = await api.get<{ applications: StudentApplication[] }>('/applications/student');
        setApplications(data.applications ?? []);
      } catch (err) {
        setError('Failed to load applications.');
      } finally {
        setIsLoading(false);
      }
    };

    loadApplications();
  }, [refreshKey]);

  if (isLoading) {
    return <p className="text-sm text-slate-500">Loading applications…</p>;
  }

  if (error) {
    return <p className="text-sm text-rose-500">{error}</p>;
  }

  if (!applications.length) {
    return <p className="text-sm text-slate-500">No applications submitted yet.</p>;
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
      <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
        <thead className="bg-slate-50 dark:bg-slate-900/60">
          <tr>
            <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Submission Date
            </th>
            <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Status
            </th>
            <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Receipt
            </th>
            <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Notes
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
          {applications.map((application) => (
            <tr key={application.application_id}>
              <td className="px-4 py-2 text-sm text-slate-700 dark:text-slate-200">
                {new Date(application.submission_date).toLocaleString()}
              </td>
              <td className="px-4 py-2 text-sm text-slate-700 dark:text-slate-200">{application.status}</td>
              <td className="px-4 py-2 text-sm text-slate-700 dark:text-slate-200">
                {application.fee_receipt_url ? (
                  <a className="text-slate-600 underline dark:text-slate-300" href={application.fee_receipt_url} target="_blank" rel="noreferrer">
                    View receipt
                  </a>
                ) : (
                  '—'
                )}
              </td>
              <td className="px-4 py-2 text-sm text-slate-700 dark:text-slate-200">
                {application.rejection_reason ?? '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationStatusList;
