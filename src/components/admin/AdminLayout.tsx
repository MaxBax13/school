import { ReactNode, useEffect, useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { LogOut, Calendar, Users, Phone, Image, Award, UserCircle, BarChart3 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [pendingBookings, setPendingBookings] = useState(0);
  const [pendingCallbacks, setPendingCallbacks] = useState(0);

  useEffect(() => {
    loadPendingCounts();

    const bookingsSubscription = supabase
      .channel('bookings-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'bookings' }, () => {
        loadPendingCounts();
      })
      .subscribe();

    const callbacksSubscription = supabase
      .channel('callbacks-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'callback_requests' }, () => {
        loadPendingCounts();
      })
      .subscribe();

    return () => {
      bookingsSubscription.unsubscribe();
      callbacksSubscription.unsubscribe();
    };
  }, []);

  async function loadPendingCounts() {
    try {
      const [bookingsResult, callbacksResult] = await Promise.all([
        supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('callback_requests').select('*', { count: 'exact', head: true }).eq('status', 'pending')
      ]);

      setPendingBookings(bookingsResult.count || 0);
      setPendingCallbacks(callbacksResult.count || 0);
    } catch (error) {
      console.error('Error loading pending counts:', error);
    }
  }

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const menuItems = [
    { path: '/admin/schedule', icon: Calendar, label: 'Расписание', badge: 0 },
    { path: '/admin/bookings', icon: Users, label: 'Заявки на запись', badge: pendingBookings },
    { path: '/admin/callbacks', icon: Phone, label: 'Обратный звонок', badge: pendingCallbacks },
    { path: '/admin/teacher', icon: UserCircle, label: 'Преподаватель', badge: 0 },
    { path: '/admin/gallery', icon: Image, label: 'Галерея', badge: 0 },
    { path: '/admin/certificates', icon: Award, label: 'Дипломы', badge: 0 },
    { path: '/admin/trackers', icon: BarChart3, label: 'Счетчики', badge: 0 },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Админ панель</h1>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Выйти
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <nav className="bg-white rounded-lg shadow-sm p-4 mb-8">
          <ul className="flex flex-wrap gap-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors relative ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                    {item.badge > 0 && (
                      <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[20px] h-5 px-1.5 bg-red-500 text-white text-xs font-bold rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="bg-white rounded-lg shadow-sm p-6">{children}</div>
      </div>
    </div>
  );
}
