import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useGuestAuth } from '@/hooks/useGuestAuth';

export function useAdminRole() {
  const { user, loading: authLoading } = useGuestAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (authLoading) {
      setLoading(true);
      return () => { active = false; };
    }
    if (!user || user.is_anonymous) {
      setIsAdmin(false);
      setLoading(false);
      return () => { active = false; };
    }

    setLoading(true);
    void supabase.rpc('has_role', { _user_id: user.id, _role: 'admin' }).then(({ data, error }) => {
      if (!active) return;
      setIsAdmin(!error && data === true);
      setLoading(false);
    }).catch(() => {
      if (!active) return;
      setIsAdmin(false);
      setLoading(false);
    });

    return () => { active = false; };
  }, [authLoading, user?.id]);

  return { isAdmin, loading };
}