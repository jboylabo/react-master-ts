import { Link, Navigate, Route, Routes } from 'react-router'
import './App.css'
import { useAuth } from './auth/AuthContext'
import { RequireAuth } from './auth/RequireAuth'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { MyPage } from './pages/MyPage'

function App() {
  const { auth, logout } = useAuth()

  return (
    <>
      <nav>
        <Link to="/">ホーム</Link> | <Link to="/mypage">マイページ</Link> |{' '}
        {auth ? (
          <button type="button" onClick={logout}>ログアウト</button>
        ) : (
          <Link to="/login">ログイン</Link>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        {/* この中のルートはログインが必要 */}
        <Route element={<RequireAuth />}>
          <Route path="/mypage" element={<MyPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
