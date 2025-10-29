import { StateCreator, create } from 'zustand';

export type UserRole =
  | 'student'
  | 'provost_staff'
  | 'provost_admin'
  | 'dept_staff'
  | 'dept_admin'
  | 'cc_staff'
  | 'cc_admin';

type UserProfile = {
  user_id: number;
  username: string;
  role: UserRole;
};

type StudentProfile = {
  student_id: number;
  name: string;
  enrollment_no: string;
  department: {
    department_id: number;
    name: string;
  };
  hall: {
    hall_id: number;
    name: string;
  };
} | null;

export type AuthState = {
  token: string | null;
  user: UserProfile | null;
  studentProfile: StudentProfile;
  isHydrated: boolean;
  hydrate: () => void;
  login: (payload: { token: string; user: UserProfile; studentProfile?: StudentProfile }) => void;
  logout: () => void;
  setStudentProfile: (profile: StudentProfile) => void;
};

const STORAGE_KEY = 'wcs_auth_state';

const readPersistedState = (): Pick<AuthState, 'token' | 'user' | 'studentProfile'> => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { token: null, user: null, studentProfile: null };
  }

  try {
    const parsed = JSON.parse(raw) as { 
      token: string | null; 
      user: UserProfile | null;
      studentProfile: StudentProfile;
    };
    return {
      token: parsed.token ?? null,
      user: parsed.user ?? null,
      studentProfile: parsed.studentProfile ?? null,
    };
  } catch (error) {
    console.warn('Failed to parse auth state from storage', error);
    return { token: null, user: null, studentProfile: null };
  }
};

const persistState = (state: Pick<AuthState, 'token' | 'user' | 'studentProfile'>) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

const storeCreator: StateCreator<AuthState> = (set) => ({
  token: null,
  user: null,
  studentProfile: null,
  isHydrated: false,
  hydrate: () => {
    const { token, user, studentProfile } = readPersistedState();
    set({ token, user, studentProfile, isHydrated: true });
  },
  login: ({ token, user, studentProfile }: { token: string; user: UserProfile; studentProfile?: StudentProfile }) => {
    const profile = studentProfile ?? null;
    persistState({ token, user, studentProfile: profile });
    set({ token, user, studentProfile: profile, isHydrated: true });
  },
  logout: () => {
    persistState({ token: null, user: null, studentProfile: null });
    set({ token: null, user: null, studentProfile: null, isHydrated: true });
  },
  setStudentProfile: (profile: StudentProfile) => {
    const state = useAuthStore.getState();
    persistState({ token: state.token, user: state.user, studentProfile: profile });
    set({ studentProfile: profile });
  },
});

export const useAuthStore = create<AuthState>(storeCreator);
