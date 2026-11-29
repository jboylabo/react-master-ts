import { useState } from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../auth/AuthContext';

export const LoginPage: React.FC = () => {
  const { auth, login } = useAuth();
  const location = useLocation();
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');

  // ログイン済み(ログイン直後を含む)なら、元のページへ移る
  if (auth) return <Navigate to={location.state?.from?.pathname ?? '/mypage'} replace />;

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    // ダミーなので、空欄でなければ成功
    if (!userName.trim() || !password) return;
    login(userName.trim());
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>ログイン</h2>
      <input
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        placeholder="ユーザー名"
        autoComplete="username"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="パスワード"
        autoComplete="current-password"
        required
      />
      <button type="submit">ログイン</button>
    </form>
  );
};
