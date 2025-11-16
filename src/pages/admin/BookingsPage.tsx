import { useEffect, useState } from 'react';
import { supabase, Booking, Group } from '../../lib/supabase';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { CheckCircle, XCircle, Clock, Trash2 } from 'lucide-react';

interface BookingWithGroup extends Booking {
  group?: Group;
}

export function BookingsPage() {
  const [bookings, setBookings] = useState<BookingWithGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');

  useEffect(() => {
    loadBookings();
  }, []);

  async function loadBookings() {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          group:groups(*)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBookings(data || []);
    } catch (error) {
      console.error('Error loading bookings:', error);
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id: string, status: 'pending' | 'confirmed' | 'cancelled') {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status })
        .eq('id', id);

      if (error) throw error;
      loadBookings();
    } catch (error) {
      console.error('Error updating booking:', error);
      alert('Ошибка при обновлении статуса');
    }
  }

  async function deleteBooking(id: string) {
    if (!confirm('Вы уверены, что хотите удалить эту заявку?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('bookings')
        .delete()
        .eq('id', id);

      if (error) throw error;
      loadBookings();
    } catch (error) {
      console.error('Error deleting booking:', error);
      alert('Ошибка при удалении заявки');
    }
  }

  const filteredBookings = bookings.filter((booking) => {
    if (filter === 'all') return true;
    return booking.status === filter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            Подтверждено
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
            <XCircle className="w-4 h-4" />
            Отменено
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
            <Clock className="w-4 h-4" />
            Ожидает
          </span>
        );
    }
  };

  const formatSchedule = (schedule: string) => {
    return schedule === 'mon_wed' ? 'Пн/Ср' : 'Вт/Чт';
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Заявки на запись</h2>

        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Все ({bookings.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'pending'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Ожидают ({bookings.filter((b) => b.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilter('confirmed')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'confirmed'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Подтверждены ({bookings.filter((b) => b.status === 'confirmed').length})
          </button>
          <button
            onClick={() => setFilter('cancelled')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'cancelled'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Отменены ({bookings.filter((b) => b.status === 'cancelled').length})
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredBookings.map((booking) => (
          <div
            key={booking.id}
            className="bg-gray-50 p-6 rounded-lg"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {booking.parent_name}
                </h3>
                <p className="text-gray-600">Телефон: {booking.parent_phone}</p>
              </div>
              {getStatusBadge(booking.status)}
            </div>

            <div className="bg-white p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-600 mb-2">
                <span className="font-medium">Ребенок:</span> {booking.child_name} ({booking.child_age} лет)
              </p>
              {booking.group && (
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Группа:</span>{' '}
                  {formatSchedule(booking.group.schedule)} {booking.group.time_slot}
                </p>
              )}
              <p className="text-xs text-gray-500 mt-2">
                Дата заявки: {new Date(booking.created_at).toLocaleString('ru-RU')}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {booking.status === 'pending' && (
                <>
                  <button
                    onClick={() => updateStatus(booking.id, 'confirmed')}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Подтвердить
                  </button>
                  <button
                    onClick={() => updateStatus(booking.id, 'cancelled')}
                    className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                  >
                    <XCircle className="w-4 h-4" />
                    Отменить
                  </button>
                </>
              )}
              {booking.status === 'confirmed' && (
                <>
                  <button
                    onClick={() => updateStatus(booking.id, 'pending')}
                    className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors"
                  >
                    <Clock className="w-4 h-4" />
                    В ожидание
                  </button>
                  <button
                    onClick={() => updateStatus(booking.id, 'cancelled')}
                    className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                  >
                    <XCircle className="w-4 h-4" />
                    Отменить
                  </button>
                </>
              )}
              {booking.status === 'cancelled' && (
                <>
                  <button
                    onClick={() => updateStatus(booking.id, 'pending')}
                    className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors"
                  >
                    <Clock className="w-4 h-4" />
                    В ожидание
                  </button>
                  <button
                    onClick={() => updateStatus(booking.id, 'confirmed')}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Подтвердить
                  </button>
                </>
              )}
              <button
                onClick={() => deleteBooking(booking.id)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors ml-auto"
              >
                <Trash2 className="w-4 h-4" />
                Удалить
              </button>
            </div>
          </div>
        ))}

        {filteredBookings.length === 0 && (
          <p className="text-center text-gray-500 py-12">Нет заявок</p>
        )}
      </div>
    </AdminLayout>
  );
}
