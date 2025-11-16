import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Plus, Trash2, Save, X } from 'lucide-react';

interface Tracker {
  id: string;
  name: string;
  script_code: string;
  is_active: boolean;
  created_at: string;
}

export function TrackersPage() {
  const [trackers, setTrackers] = useState<Tracker[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    script_code: '',
    is_active: true
  });

  useEffect(() => {
    loadTrackers();
  }, []);

  async function loadTrackers() {
    setLoading(true);
    const { data, error } = await supabase
      .from('analytics_trackers')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error loading trackers:', error);
    } else {
      setTrackers(data || []);
    }
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (editingId) {
      const { error } = await supabase
        .from('analytics_trackers')
        .update({
          name: formData.name,
          script_code: formData.script_code,
          is_active: formData.is_active,
          updated_at: new Date().toISOString()
        })
        .eq('id', editingId);

      if (error) {
        console.error('Error updating tracker:', error);
        alert('Ошибка при обновлении счетчика');
      } else {
        setEditingId(null);
        resetForm();
        loadTrackers();
      }
    } else {
      const { error } = await supabase
        .from('analytics_trackers')
        .insert([formData]);

      if (error) {
        console.error('Error adding tracker:', error);
        alert('Ошибка при добавлении счетчика');
      } else {
        setIsAdding(false);
        resetForm();
        loadTrackers();
      }
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Удалить этот счетчик?')) return;

    const { error } = await supabase
      .from('analytics_trackers')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting tracker:', error);
      alert('Ошибка при удалении счетчика');
    } else {
      loadTrackers();
    }
  }

  async function toggleActive(id: string, currentState: boolean) {
    const { error } = await supabase
      .from('analytics_trackers')
      .update({ is_active: !currentState, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error toggling tracker:', error);
      alert('Ошибка при изменении статуса');
    } else {
      loadTrackers();
    }
  }

  function startEdit(tracker: Tracker) {
    setEditingId(tracker.id);
    setFormData({
      name: tracker.name,
      script_code: tracker.script_code,
      is_active: tracker.is_active
    });
    setIsAdding(false);
  }

  function resetForm() {
    setFormData({ name: '', script_code: '', is_active: true });
    setIsAdding(false);
    setEditingId(null);
  }

  if (loading) {
    return <div className="p-6">Загрузка...</div>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Счетчики аналитики</h1>
        {!isAdding && !editingId && (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Добавить счетчик
          </button>
        )}
      </div>

      {(isAdding || editingId) && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">
            {editingId ? 'Редактировать счетчик' : 'Новый счетчик'}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Название
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Например: Яндекс.Метрика"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Код счетчика
                </label>
                <textarea
                  value={formData.script_code}
                  onChange={(e) => setFormData({ ...formData, script_code: e.target.value })}
                  placeholder="Вставьте код счетчика (например, скрипт Яндекс.Метрики)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                  rows={8}
                  required
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="is_active" className="ml-2 text-sm text-gray-700">
                  Активен
                </label>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Сохранить
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Отмена
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {trackers.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
            Нет добавленных счетчиков
          </div>
        ) : (
          trackers.map((tracker) => (
            <div
              key={tracker.id}
              className="bg-white rounded-lg shadow-md p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold">{tracker.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        tracker.is_active
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {tracker.is_active ? 'Активен' : 'Отключен'}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggleActive(tracker.id, tracker.is_active)}
                    className={`px-3 py-1 rounded text-sm ${
                      tracker.is_active
                        ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        : 'bg-green-200 text-green-700 hover:bg-green-300'
                    }`}
                  >
                    {tracker.is_active ? 'Отключить' : 'Включить'}
                  </button>
                  <button
                    onClick={() => startEdit(tracker)}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm hover:bg-blue-200"
                  >
                    Редактировать
                  </button>
                  <button
                    onClick={() => handleDelete(tracker.id)}
                    className="bg-red-100 text-red-700 px-3 py-1 rounded text-sm hover:bg-red-200 flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" />
                    Удалить
                  </button>
                </div>
              </div>
              <div className="bg-gray-50 rounded p-3 overflow-x-auto">
                <pre className="text-xs font-mono text-gray-700 whitespace-pre-wrap break-words">
                  {tracker.script_code}
                </pre>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
