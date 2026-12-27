import { useEffect, useState, type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { supabase, isAdminUser, isSupabaseConfigured } from '../../lib/supabase';

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const [status, setStatus] = useState<'loading' | 'authorized' | 'unauthorized'>('loading');

  useEffect(() => {
    // Eliminar cualquier rastro del antiguo mecanismo inseguro basado en localStorage
    localStorage.removeItem('admin_auth');

    if (!isSupabaseConfigured) {
      setStatus('unauthorized');
      return;
    }

    let isMounted = true;

    const verifySession = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (!isMounted) return;

      if (error || !isAdminUser(data.user)) {
        if (data.user && !isAdminUser(data.user)) {
          await supabase.auth.signOut();
        }
        setStatus('unauthorized');
        return;
      }

      setStatus('authorized');
    };

    verifySession();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isMounted) return;
      if (isAdminUser(session?.user)) {
        setStatus('authorized');
      } else {
        setStatus('unauthorized');
      }
    });

    return () => {
      isMounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (status !== 'authorized') {
    return <Navigate to="/login-secreto" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
