import React, { createContext, useState, useContext, ReactNode } from 'react';
import { MockUsers } from '../constants/Users';

export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  username: string;
  password?: string;
  email?: string;
  role: UserRole;
  isLocked?: boolean;
}

interface UserContextType {
  users: User[];
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, user: Partial<User>) => void;
  deleteUser: (id: string) => void;
  toggleLockUser: (id: string) => void;
  getUserByUsername: (username: string) => User | undefined;
}

// Convert MockUsers to robust type
const initialUsers: User[] = MockUsers.map((u, i) => ({
  id: String(Date.now() + i),
  ...u,
  role: u.role as UserRole,
  isLocked: false,
}));

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>(initialUsers);

  const addUser = (newUser: Omit<User, 'id'>) => {
    setUsers((prev) => [...prev, { ...newUser, id: String(Date.now()) }]);
  };

  const updateUser = (id: string, updatedFields: Partial<User>) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...updatedFields } : u))
    );
  };

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const toggleLockUser = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, isLocked: !u.isLocked } : u))
    );
  };

  const getUserByUsername = (username: string) => {
    return users.find((u) => u.username.toLowerCase() === username.toLowerCase());
  };

  return (
    <UserContext.Provider
      value={{ users, addUser, updateUser, deleteUser, toggleLockUser, getUserByUsername }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
};
