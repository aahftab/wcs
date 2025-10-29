import { useEffect } from 'react';
import AppRouter from './routes/AppRouter.tsx';
import { useAuthStore, type AuthState } from './store/authStore';

const App = () => {
  const hydrate = useAuthStore((state: AuthState) => state.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return <AppRouter />;
};

export default App;
