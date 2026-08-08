import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { CURRENT_USER, OTHER_USERS } from '../data/mockData';

interface AuthContextType {
  currentUser: User;
  allUsers: User[];
  isAuthenticated: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  signup: (name: string, username: string, email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updated: Partial<User>) => void;
  toggleFollow: (userId: string) => void;
  isFollowing: (userId: string) => boolean;
  switchUserPersona: (userId: string) => void;
  toggle2FA: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('synapse_user');
    return saved ? JSON.parse(saved) : CURRENT_USER;
  });

  const [allUsers, setAllUsers] = useState<User[]>([CURRENT_USER, ...OTHER_USERS]);
  const [followedUserIds, setFollowedUserIds] = useState<Set<string>>(new Set(['usr_sarah', 'usr_marcus']));
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);

  useEffect(() => {
    localStorage.setItem('synapse_user', JSON.stringify(currentUser));
  }, [currentUser]);

  const login = async (email: string): Promise<boolean> => {
    setIsAuthenticated(true);
    const matched = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase()) || CURRENT_USER;
    setCurrentUser(matched);
    return true;
  };

  const signup = async (name: string, username: string, email: string): Promise<boolean> => {
    const newUser: User = {
      ...CURRENT_USER,
      id: `usr_${Date.now()}`,
      name,
      username,
      email,
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,
      reputationScore: 100,
      followersCount: 0,
      followingCount: 2,
      level: 1,
      xp: 0,
      streakDays: 1,
    };
    setCurrentUser(newUser);
    setAllUsers(prev => [newUser, ...prev]);
    setIsAuthenticated(true);
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const updateProfile = (updated: Partial<User>) => {
    setCurrentUser(prev => ({ ...prev, ...updated }));
    setAllUsers(all => all.map(u => (u.id === currentUser.id ? { ...u, ...updated } : u)));
  };

  const toggleFollow = (userId: string) => {
    const isCurrentlyFollowing = followedUserIds.has(userId);
    setFollowedUserIds(prev => {
      const next = new Set(prev);
      if (next.has(userId)) {
        next.delete(userId);
      } else {
        next.add(userId);
      }
      return next;
    });
    setCurrentUser(u => ({
      ...u,
      followingCount: isCurrentlyFollowing ? Math.max(0, u.followingCount - 1) : u.followingCount + 1,
    }));
  };

  const isFollowing = (userId: string) => followedUserIds.has(userId);

  const switchUserPersona = (userId: string) => {
    const target = allUsers.find(u => u.id === userId);
    if (target) {
      setCurrentUser(target);
    }
  };

  const toggle2FA = () => {
    setCurrentUser(prev => ({ ...prev, twoFactorEnabled: !prev.twoFactorEnabled }));
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        allUsers,
        isAuthenticated,
        login,
        signup,
        logout,
        updateProfile,
        toggleFollow,
        isFollowing,
        switchUserPersona,
        toggle2FA,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
