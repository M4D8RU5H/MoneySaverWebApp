import { Routes, Route, Navigate } from 'react-router-dom';
import { LoginForm } from '@/features/auth/components/login-form';

function App() {
  return (
    <main className="h-full w-full">
      <Routes>
        <Route path="/login" element={
          <div className="flex items-center justify-center min-h-screen w-full bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-slate-100 via-slate-50 to-slate-200 p-4">
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center mask-[linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
            <div className="relative z-10 w-full flex justify-center">
               <LoginForm />
            </div>
          </div>
        } />

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </main>
  );
}

export default App;