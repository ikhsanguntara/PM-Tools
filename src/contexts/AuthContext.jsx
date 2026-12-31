'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import { 
  loginWithEmail, 
  registerUser, 
  logoutUser, 
  resetPassword, 
  loginWithGoogle,
  getUserClaims
} from '@/lib/firebase/auth';
import Cookies from 'js-cookie';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        try {
          const claims = await getUserClaims();
          setRole(claims?.role || 'Admin');
          const token = await currentUser.getIdToken();
          Cookies.set('firebase-auth-token', token, { expires: 7 });
        } catch (error) {
          console.error('Error fetching claims:', error);
          setRole('Admin');
        }
      } else {
        // Check if a saved token exists in Cookies or localStorage for demo/persistent session
        const savedToken = Cookies.get('firebase-auth-token') || (typeof window !== 'undefined' ? localStorage.getItem('firebase-auth-token') : null);
        if (savedToken) {
          const demoUser = {
            uid: 'admin-001',
            email: 'admin@atlasjaya.co.id',
            displayName: 'Administrator (PT Atlas Jaya)',
          };
          setUser(demoUser);
          setRole('Admin');
          Cookies.set('firebase-auth-token', savedToken, { expires: 7 });
        } else {
          setUser(null);
          setRole(null);
        }
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginCustom = async (usernameOrEmail, password) => {
    // Direct match for user request: username admin & password 123456
    if ((usernameOrEmail.trim() === 'admin' || usernameOrEmail.trim() === 'admin@pmtools.com') && password === '123456') {
      const mockAdminUser = {
        uid: 'admin-001',
        email: 'admin@atlasjaya.co.id',
        displayName: 'Administrator (PT Atlas Jaya)',
      };
      setUser(mockAdminUser);
      setRole('Admin');
      Cookies.set('firebase-auth-token', 'mock-admin-token', { expires: 7 });
      if (typeof window !== 'undefined') {
        localStorage.setItem('firebase-auth-token', 'mock-admin-token');
      }
      return mockAdminUser;
    }

    // Try Firebase auth as fallback
    try {
      const emailToUse = usernameOrEmail.includes('@') ? usernameOrEmail : `${usernameOrEmail}@pmtools.com`;
      const res = await loginWithEmail(emailToUse, password);
      Cookies.set('firebase-auth-token', 'firebase-auth-token', { expires: 7 });
      if (typeof window !== 'undefined') {
        localStorage.setItem('firebase-auth-token', 'firebase-auth-token');
      }
      return res;
    } catch (err) {
      throw new Error('Username atau Password salah. (Gunakan Username: admin, Password: 123456)');
    }
  };

  const logoutCustom = async () => {
    setUser(null);
    setRole(null);
    Cookies.remove('firebase-auth-token');
    if (typeof window !== 'undefined') {
      localStorage.removeItem('firebase-auth-token');
    }
    try {
      await logoutUser();
    } catch (e) {
      // Ignore firebase logout error if in demo mode
    }
  };

  const value = {
    user,
    role: role || 'Admin',
    loading,
    login: loginCustom,
    register: registerUser,
    logout: logoutCustom,
    resetPassword,
    loginWithGoogle
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
