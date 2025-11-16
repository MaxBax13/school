import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Phone, CheckCircle, Clock, Trash2 } from 'lucide-react';

interface CallbackRequest {
  id: string;
  name: string;
  phone: string;
  status: string;
  created_at: string;
}

export function CallbacksPage() {
  const [requests, setRequests] = useState<CallbackRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'contacted' | 'completed'>('all');

  useEffect(() => {
    loadRequests();
  }, []);

  async function loadRequests() {
    try {
      const { data, error } = await supabase
        .from('callback_requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRequests(data || []);
    } catch (error) {
      console.error('Error loading callback requests:', error);
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id: string, status: 'pending' | 'contacted' | 'completed') {
    try {
      const { error } = await supabase
        .from('callback_requests')
        .update({ status })
        .eq('id', id);

      if (error) throw error;
      loadRequests();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Ошибка при обновлении статуса');
    }
  }

  async function deleteRequest(id: string) {
    if (!confirm('Вы уверены, что хотите удалить эту заявку?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('callback_requests')
        .delete()
        .eq('id', id);

      if (error) throw error;
      loadRequests();
    } catch (error) {
      console.error('Error deleting request:', error);
      alert('Ошибка при удалении заявки');
    }
  }

  const filteredRequests = requests.filter((request) => {
    if (filter === 'all') return true;
    return request.status === filter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'contacted':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            <Phone className="w-4 h-4" />
            Связались
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            Завершено
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
            <Phone className="w-4 h-4" />
            Ожидает
          </span>
        );
    }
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
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Заявки на обратный звонок</h2>

        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Все ({requests.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'pending'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Ожидают ({requests.filter((r) => r.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilter('contacted')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'contacted'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Связались ({requests.filter((r) => r.status === 'contacted').length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'completed'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Завершены ({requests.filter((r) => r.status === 'completed').length})
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <div
            key={request.id}
            className="bg-gray-50 p-6 rounded-lg"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {request.name}
                </h3>
                <p className="text-gray-600">Телефон: {request.phone}</p>
                <p className="text-xs text-gray-500 mt-2">
                  Дата заявки: {new Date(request.created_at).toLocaleString('ru-RU')}
                </p>
              </div>
              {getStatusBadge(request.status)}
            </div>

            <div className="flex flex-wrap gap-2">
              {request.status === 'pending' && (
                <>
                  <button
                    onClick={() => updateStatus(request.id, 'contacted')}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Связались
                  </button>
                  <button
                    onClick={() => updateStatus(request.id, 'completed')}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Завершить
                  </button>
                </>
              )}
              {request.status === 'contacted' && (
                <>
                  <button
                    onClick={() => updateStatus(request.id, 'pending')}
                    className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors"
                  >
                    <Clock className="w-4 h-4" />
                    В ожидание
                  </button>
                  <button
                    onClick={() => updateStatus(request.id, 'completed')}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Завершить
                  </button>
                </>
              )}
              {request.status === 'completed' && (
                <>
                  <button
                    onClick={() => updateStatus(request.id, 'pending')}
                    className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors"
                  >
                    <Clock className="w-4 h-4" />
                    В ожидание
                  </button>
                  <button
                    onClick={() => updateStatus(request.id, 'contacted')}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Связались
                  </button>
                </>
              )}
              <button
                onClick={() => deleteRequest(request.id)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors ml-auto"
              >
                <Trash2 className="w-4 h-4" />
                Удалить
              </button>
            </div>
          </div>
        ))}

        {filteredRequests.length === 0 && (
          <p className="text-center text-gray-500 py-12">Нет заявок</p>
        )}
      </div>
    </AdminLayout>
  );
}
