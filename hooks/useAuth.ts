'use client';

import { useLocalStorage } from '@/lib/useLocalStorage';
import { User } from '@/types';

export function useAuth() {
  const [user, setUser] = useLocalStorage<User | null>('yaofan-user', null);
  const [isAuthenticated, setIsAuthenticated] = useLocalStorage<boolean>(
    'yaofan-authenticated',
    false
  );

  const login = (userData: User) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
    }
  };

  return {
    user,
    isAuthenticated,
    login,
    logout,
    updateUser,
  };
}
