import { ChangeEvent, FormEvent, useState } from 'react';
import api from '../api/client';

type ApplicationFormProps = {
  onSubmitted?: () => void;
};

const ApplicationForm = ({ onSubmitted }: ApplicationFormProps) => {
  const [feeReceipt, setFeeReceipt] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const [file] = event.target.files ?? [];
    setFeeReceipt(file ?? null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!feeReceipt) {
      setError('Please upload a fee receipt image before submitting.');
      return;
    }

    setIsSubmitting(true);
    setMessage(null);
    setError(null);

    try {
      const payload = new FormData();
      payload.append('fee_receipt', feeReceipt);

      await api.post('/applications', payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

  setMessage('Application submitted successfully.');
      setFeeReceipt(null);
      event.currentTarget.reset();
  onSubmitted?.();
    } catch (err) {
      setError('Failed to submit the application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-1">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="fee_receipt">
          Fee Receipt
        </label>
        <input
          id="fee_receipt"
          type="file"
          accept="image/*"
          className="w-full rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-6 text-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          onChange={handleFileChange}
          required
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">Only image formats are allowed.</p>
      </div>
      {message ? <p className="text-sm text-emerald-500">{message}</p> : null}
      {error ? <p className="text-sm text-rose-500">{error}</p> : null}
      <button
        type="submit"
        className="w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Submitting…' : 'Submit Application'}
      </button>
    </form>
  );
};

export default ApplicationForm;
