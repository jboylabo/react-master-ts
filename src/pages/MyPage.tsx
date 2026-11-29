import { useAuth } from '../auth/AuthContext';

export const MyPage: React.FC = () => {
  const { auth } = useAuth();

  return (
    <section>
      <h2>マイページ</h2>
      <p>ユーザー名: {auth?.userName}</p>
      <p>トークン: <code>{auth?.token}</code></p>
    </section>
  );
};
