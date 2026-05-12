
"use client"

import { useAuth } from './use-auth';

export function useAdminUser() {
  const { user, profile, loading, hasPermission } = useAuth();

  const isAdmin = profile?.role === 'admin' || profile?.role === 'superadmin';

  return {
    user,
    profile,
    loading,
    isAdmin,
    hasPermission
  };
}
