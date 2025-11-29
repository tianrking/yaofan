'use client';

import { useLocalStorage } from '@/lib/useLocalStorage';
import { User } from '@/types';

export function useUsers() {
  const [users, setUsers] = useLocalStorage<User[]>('yaofan-users', []);

  const addUser = (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newUser: User = {
      ...userData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    return newUser;
  };

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const { password, ...updatesWithoutPassword } = updates;
          return { ...u, ...updatesWithoutPassword, updatedAt: new Date().toISOString() };
        }
        return u;
      })
    );
  };

  const getUserById = (id: string) => {
    return users.find((u) => u.id === id);
  };

  const getUserByUsername = (username: string) => {
    return users.find((u) => u.username === username);
  };

  return {
    users,
    addUser,
    updateUser,
    getUserById,
    getUserByUsername,
  };
}
