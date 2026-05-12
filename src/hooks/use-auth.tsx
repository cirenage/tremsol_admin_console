"use client"

import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/firebase';
import { UserProfile } from '@/types';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  hasPermission: (menu: string) => boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  hasPermission: () => false,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          const docRef = doc(db, 'users', firebaseUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setProfile({ id: docSnap.id, ...docSnap.data() } as UserProfile);
          } else {
            // Fallback for case where auth user exists but profile doc doesn't yet
            setProfile({ 
              id: firebaseUser.uid, 
              uid: firebaseUser.uid, 
              email: firebaseUser.email || '', 
              role: 'admin' // Default to admin for first user in studio env
            } as UserProfile);
          }
        } catch (e) {
          console.error("Error fetching profile:", e);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const hasPermission = (menu: string) => {
    if (!profile) return false;
    
    // Admin and Superadmin have full access by default
    if (profile.role === 'admin' || profile.role === 'superadmin' || profile.role === 'staff') {
       // If allowedMenus is missing, null, or empty, show ALL menus by default
       if (!profile.allowedMenus || profile.allowedMenus.length === 0) {
         return true;
       }
       // Otherwise, restrict to specified menus
       return profile.allowedMenus.includes(menu);
    }
    
    return false;
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
