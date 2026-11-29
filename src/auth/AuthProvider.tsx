import { useCallback, useMemo, useState } from 'react';
import { AuthContext, type Auth } from './AuthContext';

const STORAGE_KEY = 'dummy-auth';

// 保存値が壊れていたら未ログインとして扱う
const loadAuth = (): Auth | null => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    return typeof saved?.token === 'string' && typeof saved?.userName === 'string' ? saved : null;
  } catch {
    return null;
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 関数を渡すと、localStorage の読み込みは初回だけになる
  const [auth, setAuth] = useState(loadAuth);

  const login = useCallback((userName: string) => {
    // ダミーのトークン。本来はサーバーが発行する
    const next = { token: crypto.randomUUID(), userName };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setAuth(next);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setAuth(null);
  }, []);

  // 参照を固定して、利用側の不要な再レンダーを防ぐ
  const value = useMemo(() => ({ auth, login, logout }), [auth, login, logout]);

  return <AuthContext value={value}>{children}</AuthContext>;
};
