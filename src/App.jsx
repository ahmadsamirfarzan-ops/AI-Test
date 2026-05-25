import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import BooksPage from './pages/BooksPage';
import BorrowedPage from './pages/BorrowedPage';
import AdminUsersPage from './pages/AdminUsersPage';

export default function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <Routes>
      <Route path="/login" element={<LoginPage setUser={setUser} />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/" element={<ProtectedRoute user={user}><DashboardLayout user={user} onLogout={logout} /></ProtectedRoute>}>
        <Route index element={<DashboardPage user={user} />} />
        <Route path="books" element={<BooksPage user={user} />} />
        <Route path="borrowed" element={<BorrowedPage user={user} />} />
        <Route path="admin/users" element={<ProtectedRoute user={user} role="admin"><AdminUsersPage /></ProtectedRoute>} />
      </Route>
      <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
    </Routes>
  );
}
