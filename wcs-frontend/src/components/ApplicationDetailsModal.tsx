import { MouseEvent, useEffect, useState } from 'react';
import api from '../api/client';
import { useAuthStore, type AuthState, type UserRole } from '../store/authStore';
import type { QueueApplication } from './ApplicationQueue';

type ApplicationDetailsModalProps = {
  application: QueueApplication | null;
  onClose: () => void;
  onActionComplete: () => void;
};

type ActionKey = 'verify' | 'approve' | 'reject' | 'activate';

type ActionDefinition = {
  key: ActionKey;
  label: string;
  variant: 'primary' | 'danger' | 'secondary';
  handler: () => Promise<void>;
  disabled?: boolean;
};

const actionRoles: Record<ActionKey, UserRole[]> = {
  verify: ['provost_staff', 'provost_admin', 'dept_staff', 'dept_admin', 'cc_staff', 'cc_admin'],
  approve: ['provost_admin', 'dept_admin'],
  reject: ['provost_admin', 'dept_admin', 'cc_admin'],
  activate: ['cc_staff', 'cc_admin'],
};

const statusAllowsAction = (status: string, action: ActionKey) => {
  switch (action) {
    case 'verify':
      return status.startsWith('Pending');
    case 'approve':
      return status === 'Pending Provost Approval' || status === 'Pending Dept Approval';
    case 'reject':
      return status !== 'Completed' && status !== 'Rejected';
    case 'activate':
      return status === 'Pending CC Activation';
    default:
      return false;
  }
};

const ApplicationDetailsModal = ({ application, onClose, onActionComplete }: ApplicationDetailsModalProps) => {
  const user = useAuthStore((state: AuthState) => state.user);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setIsProcessing(false);
  }, [application]);

  if (!application) {
    return null;
  }

  const userRole = user?.role;

  const runAction = async (actionKey: ActionKey, payload?: Record<string, unknown>) => {
    if (!userRole) {
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      switch (actionKey) {
        case 'verify':
          await api.put(`/applications/${application.application_id}/verify`);
          break;
        case 'approve':
          await api.put(`/applications/${application.application_id}/approve`);
          break;
        case 'reject':
          await api.put(`/applications/${application.application_id}/reject`, payload);
          break;
        case 'activate':
          await api.put(`/applications/${application.application_id}/activate`);
          break;
        default:
          break;
      }
      onActionComplete();
      onClose();
    } catch (err) {
      setError('Failed to update application status.');
    } finally {
      setIsProcessing(false);
    }
  };

  const buildActions = (): ActionDefinition[] => {
    if (!userRole) {
      return [];
    }

    const base: ActionDefinition[] = [];

    const enable = (action: ActionKey) =>
      actionRoles[action].includes(userRole) && statusAllowsAction(application.status, action);

    if (enable('verify')) {
      base.push({ key: 'verify', label: 'Verify', variant: 'primary', handler: () => runAction('verify') });
    }

    if (enable('approve')) {
      base.push({ key: 'approve', label: 'Approve', variant: 'primary', handler: () => runAction('approve') });
    }

    if (enable('reject')) {
      base.push({
        key: 'reject',
        label: 'Reject',
        variant: 'danger',
        handler: async () => {
          const reason = window.prompt('Provide a rejection reason:');
          if (!reason) {
            return;
          }
          await runAction('reject', { rejection_reason: reason });
        },
      });
    }

    if (enable('activate')) {
      base.push({ key: 'activate', label: 'Activate WiFi', variant: 'secondary', handler: () => runAction('activate') });
    }

    return base;
  };

  const actions = buildActions();

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 px-4"
      onClick={(event: MouseEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-100">Application #{application.application_id}</h2>
            <p className="text-sm text-slate-400">Submitted {new Date(application.submission_date).toLocaleString()}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-md px-2 py-1 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
          >
            Close
          </button>
        </div>

        <div className="space-y-4 text-sm text-slate-200">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Student</h3>
            <p>
              {application.Student?.name ?? 'Unknown student'} · {application.Student?.enrollment_no ?? 'N/A'}
            </p>
            <p className="text-xs text-slate-400">
              Department: {application.Student?.Department?.name ?? 'N/A'} · Hall: {application.Student?.Hall?.name ?? 'N/A'}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Status</h3>
            <p>{application.status}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Fee Receipt</h3>
            {application.fee_receipt_url ? (
              <a
                href={application.fee_receipt_url}
                target="_blank"
                rel="noreferrer"
                className="text-slate-300 underline"
              >
                View uploaded receipt
              </a>
            ) : (
              <p>No receipt uploaded.</p>
            )}
          </div>
          {application.rejection_reason ? (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Rejection Reason</h3>
              <p>{application.rejection_reason}</p>
            </div>
          ) : null}
        </div>

        {error ? <p className="mt-4 text-sm text-rose-400">{error}</p> : null}

        <div className="mt-6 flex flex-wrap gap-3">
          {actions.map((action) => (
            <button
              key={action.key}
              onClick={action.handler}
              disabled={isProcessing}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-slate-700 disabled:cursor-not-allowed disabled:opacity-60 ${
                action.variant === 'primary'
                  ? 'bg-slate-100 text-slate-900 hover:bg-white'
                  : action.variant === 'danger'
                  ? 'bg-rose-500 text-white hover:bg-rose-400'
                  : 'bg-slate-800 text-slate-100 hover:bg-slate-700'
              }`}
            >
              {isProcessing ? 'Processing…' : action.label}
            </button>
          ))}
          {!actions.length ? <p className="text-sm text-slate-500">No available actions for your role.</p> : null}
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetailsModal;
