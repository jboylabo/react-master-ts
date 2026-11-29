import { createContext, useContext } from 'react';

export type Auth = {
  token: string;
  userName: string;
};

type AuthContextValue = {
  auth: Auth | null; // null なら未ログイン
  login: (userName: string) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export const useAuth = () => {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth は AuthProvider の中で使ってください');
  return value;
};
