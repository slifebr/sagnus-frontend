import { useEffect } from 'react';
import { useAuthStore } from '@/features/auth/store/auth.store';
import { Outlet } from '@tanstack/react-router';

export function App() {
  const restoreSession = useAuthStore((s) => s.restoreSession);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  return <Outlet />;
}
