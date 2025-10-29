import LoginForm from '../components/LoginForm.tsx';

const LoginPage = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 dark:bg-slate-950">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl dark:bg-slate-900">
        <header className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">WiFi Continuation System</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Sign in to manage WiFi continuation requests.</p>
        </header>
        <LoginForm />
      </div>
    </main>
  );
};

export default LoginPage;
