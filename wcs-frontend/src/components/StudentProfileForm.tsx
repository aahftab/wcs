import { useState, useEffect } from 'react';
import api from '../api/client';
import { useAuthStore } from '../store/authStore';

type Department = {
  department_id: number;
  name: string;
};

type Hall = {
  hall_id: number;
  name: string;
};

type StudentProfileFormProps = {
  onCompleted: () => void;
};

const StudentProfileForm = ({ onCompleted }: StudentProfileFormProps) => {
  const [name, setName] = useState('');
  const [enrollmentNo, setEnrollmentNo] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [hallId, setHallId] = useState('');
  const [departments, setDepartments] = useState<Department[]>([]);
  const [halls, setHalls] = useState<Hall[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const setStudentProfile = useAuthStore((state) => state.setStudentProfile);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [deptResponse, hallResponse] = await Promise.all([
          api.get('/students/departments'),
          api.get('/students/halls'),
        ]);
        setDepartments(deptResponse.data);
        setHalls(hallResponse.data);
      } catch (err) {
        console.error('Failed to fetch departments and halls', err);
        setError('Failed to load form data');
      }
    };

    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/students/profile', {
        name,
        enrollment_no: enrollmentNo,
        department_id: parseInt(departmentId, 10),
        hall_id: parseInt(hallId, 10),
      });

      // Update auth store with student profile
      setStudentProfile(response.data);
      onCompleted();
    } catch (err: any) {
      console.error('Failed to create profile', err);
      setError(err.response?.data?.error || 'Failed to create profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-lg dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-2 text-2xl font-bold text-slate-900 dark:text-slate-100">Complete Your Profile</h2>
      <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
        Please fill in your details to continue
      </p>

      {error && (
        <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label htmlFor="enrollment" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Enrollment Number
          </label>
          <input
            type="text"
            id="enrollment"
            value={enrollmentNo}
            onChange={(e) => setEnrollmentNo(e.target.value)}
            required
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            placeholder="Enter your enrollment number"
          />
        </div>

        <div>
          <label htmlFor="department" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Department
          </label>
          <select
            id="department"
            value={departmentId}
            onChange={(e) => setDepartmentId(e.target.value)}
            required
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="">Select department</option>
            {departments.map((dept) => (
              <option key={dept.department_id} value={dept.department_id}>
                {dept.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="hall" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Hall of Residence
          </label>
          <select
            id="hall"
            value={hallId}
            onChange={(e) => setHallId(e.target.value)}
            required
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="">Select hall</option>
            {halls.map((hall) => (
              <option key={hall.hall_id} value={hall.hall_id}>
                {hall.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 dark:focus:ring-offset-slate-900"
        >
          {loading ? 'Saving...' : 'Save Profile'}
        </button>
      </form>
    </div>
  );
};

export default StudentProfileForm;
