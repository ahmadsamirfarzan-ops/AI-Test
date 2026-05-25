import { Link, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function DashboardLayout({ user, onLogout }) {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-slate-900 text-white p-4 space-y-3">
        <h2 className="text-xl font-bold">LMS</h2>
        <Link className="block" to="/">Dashboard</Link>
        <Link className="block" to="/books">{t('books')}</Link>
        <Link className="block" to="/borrowed">{t('borrowed_books')}</Link>
        {user?.role === 'admin' && <Link className="block" to="/admin/users">Users</Link>}
        <button className="bg-red-500 px-3 py-1 rounded" onClick={onLogout}>{t('logout')}</button>
      </aside>
      <main className="flex-1 p-6">
        <div className="flex justify-end mb-4"><LanguageSwitcher /></div>
        <Outlet />
      </main>
    </div>
  );
}
