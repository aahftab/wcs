import type { JSX } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginPage from '../pages/LoginPage.tsx';
import StaffDashboardPage from '../pages/StaffDashboardPage.tsx';
import StudentDashboardPage from '../pages/StudentDashboardPage';
import CompleteProfilePage from '../pages/CompleteProfilePage';
import { useAuthStore, type AuthState, type UserRole } from '../store/authStore';

type ProtectedRouteProps = {
  children: JSX.Element;
  roles?: UserRole[];
  requireProfile?: boolean;
};

const ProtectedRoute = ({ children, roles, requireProfile = false }: ProtectedRouteProps) => {
  // Select primitives individually to avoid returning a new object each render
  const token = useAuthStore((state: AuthState) => state.token);
  const user = useAuthStore((state: AuthState) => state.user);
  const studentProfile = useAuthStore((state: AuthState) => state.studentProfile);
  const isHydrated = useAuthStore((state: AuthState) => state.isHydrated);

  if (!isHydrated) {
    return null;
  }

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // If user is a student and profile is required but not present, redirect to complete profile
  if (requireProfile && user.role === 'student' && !studentProfile) {
    return <Navigate to="/student/complete-profile" replace />;
  }

  return children;
};

const DashboardRedirect = () => {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state: AuthState) => Boolean(state.token && state.user));
  const user = useAuthStore((state: AuthState) => state.user);
  const studentProfile = useAuthStore((state: AuthState) => state.studentProfile);
  const isHydrated = useAuthStore((state: AuthState) => state.isHydrated);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    if (isAuthenticated && user) {
      if (user.role === 'student') {
        // If student doesn't have a profile, redirect to complete profile page
        if (!studentProfile) {
          navigate('/student/complete-profile', { replace: true });
        } else {
          navigate('/student/dashboard', { replace: true });
        }
      } else {
        navigate('/staff/dashboard', { replace: true });
      }
    } else {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, user, studentProfile, isHydrated, navigate]);
  
  return null;
};

const AppRouter = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route
      path="/student/complete-profile"
      element={
        <ProtectedRoute roles={['student']}>
          <CompleteProfilePage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/student/dashboard"
      element={
        <ProtectedRoute roles={['student']} requireProfile={true}>
          <StudentDashboardPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/staff/dashboard"
      element={
        <ProtectedRoute
          roles={['provost_staff', 'provost_admin', 'dept_staff', 'dept_admin', 'cc_staff', 'cc_admin']}
        >
          <StaffDashboardPage />
        </ProtectedRoute>
      }
    />
    <Route path="/" element={<DashboardRedirect />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRouter;
