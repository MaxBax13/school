import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit2, X } from 'lucide-react';
import { supabase, Group } from '../../lib/supabase';
import { AdminLayout } from '../../components/admin/AdminLayout';

const DAYS = [
  { code: 'mon', label: 'Пн', fullLabel: 'Понедельник' },
  { code: 'tue', label: 'Вт', fullLabel: 'Вторник' },
  { code: 'wed', label: 'Ср', fullLabel: 'Среда' },
  { code: 'thu', label: 'Чт', fullLabel: 'Четверг' },
  { code: 'fri', label: 'Пт', fullLabel: 'Пятница' },
  { code: 'sat', label: 'Сб', fullLabel: 'Суббота' },
  { code: 'sun', label: 'Вс', fullLabel: 'Воскресенье' },
];

export function SchedulePage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingGroup, setEditingGroup] = useState<Group | null>(null);
  const [selectedDays, setSelectedDays] = useState<string[]>(['mon', 'wed']);
  const [formData, setFormData] = useState({
    name: '',
    time_slot: '',
    max_students: 6,
    age_group: '6-8',
  });

  useEffect(() => {
    loadGroups();
  }, []);

  async function loadGroups() {
    try {
      const { data, error } = await supabase
        .from('groups')
        .select('*')
        .order('schedule', { ascending: true })
        .order('time_slot', { ascending: true });

      if (error) throw error;
      setGroups(data || []);
    } catch (error) {
      console.error('Error loading groups:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (selectedDays.length === 0) {
      alert('Выберите хотя бы один день недели');
      return;
    }

    const schedule = selectedDays.sort().join(',');

    try {
      if (editingGroup) {
        const { error } = await supabase
          .from('groups')
          .update({ ...formData, schedule })
          .eq('id', editingGroup.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from('groups').insert([{ ...formData, schedule }]);

        if (error) throw error;
      }

      setShowModal(false);
      setEditingGroup(null);
      setSelectedDays(['mon', 'wed']);
      setFormData({ name: '', time_slot: '', max_students: 6, age_group: '6-8' });
      loadGroups();
    } catch (error) {
      console.error('Error saving group:', error);
      alert('Ошибка при сохранении');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Вы уверены, что хотите удалить эту группу?')) return;

    try {
      const { error } = await supabase.from('groups').delete().eq('id', id);

      if (error) throw error;
      loadGroups();
    } catch (error) {
      console.error('Error deleting group:', error);
      alert('Ошибка при удалении');
    }
  }

  function handleEdit(group: Group) {
    setEditingGroup(group);
    setSelectedDays(group.schedule.split(','));
    setFormData({
      name: group.name,
      time_slot: group.time_slot,
      max_students: group.max_students,
      age_group: group.age_group,
    });
    setShowModal(true);
  }

  function handleCloseModal() {
    setShowModal(false);
    setEditingGroup(null);
    setSelectedDays(['mon', 'wed']);
    setFormData({ name: '', time_slot: '', max_students: 6, age_group: '6-8' });
  }

  function toggleDay(dayCode: string) {
    setSelectedDays(prev => {
      if (prev.includes(dayCode)) {
        return prev.filter(d => d !== dayCode);
      } else {
        return [...prev, dayCode];
      }
    });
  }

  function getDayLabels(schedule: string): string {
    const dayCodes = schedule.split(',');
    return dayCodes
      .map(code => DAYS.find(d => d.code === code)?.label || code)
      .join(', ');
  }

  const groupedByDay: Record<string, Group[]> = {};
  DAYS.forEach(day => {
    groupedByDay[day.code] = groups.filter(g => g.schedule.split(',').includes(day.code));
  });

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
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Расписание групп</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          Добавить группу
        </button>
      </div>

      <div className="space-y-8">
        {DAYS.map(day => (
          <div key={day.code}>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              {day.fullLabel}
            </h3>
            <div className="space-y-3">
              {groupedByDay[day.code].map((group) => (
                <div
                  key={group.id}
                  className="flex items-center justify-between bg-gray-50 p-4 rounded-lg"
                >
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">{group.name}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Время: {group.time_slot} | Возраст: {group.age_group} лет
                    </p>
                    <p className="text-sm text-gray-600">
                      Дни: {getDayLabels(group.schedule)} | Максимум студентов: {group.max_students}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(group)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(group.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
              {groupedByDay[day.code].length === 0 && (
                <p className="text-gray-500 text-center py-4">Нет групп</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative">
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {editingGroup ? 'Редактировать группу' : 'Добавить группу'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Название группы
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Например: Утренняя группа"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Дни недели
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {DAYS.map(day => (
                    <button
                      key={day.code}
                      type="button"
                      onClick={() => toggleDay(day.code)}
                      className={`px-3 py-2 rounded-lg border-2 transition-all text-sm font-medium ${
                        selectedDays.includes(day.code)
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {day.label}
                    </button>
                  ))}
                </div>
                {selectedDays.length > 0 && (
                  <p className="text-sm text-gray-600 mt-2">
                    Выбрано: {getDayLabels(selectedDays.join(','))}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Время
                </label>
                <select
                  value={formData.time_slot}
                  onChange={(e) =>
                    setFormData({ ...formData, time_slot: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Выберите время</option>
                  <option value="09:00 - 10:00">09:00 - 10:00</option>
                  <option value="10:00 - 11:00">10:00 - 11:00</option>
                  <option value="11:00 - 12:00">11:00 - 12:00</option>
                  <option value="12:00 - 13:00">12:00 - 13:00</option>
                  <option value="13:00 - 14:00">13:00 - 14:00</option>
                  <option value="14:00 - 15:00">14:00 - 15:00</option>
                  <option value="15:00 - 16:00">15:00 - 16:00</option>
                  <option value="16:00 - 17:00">16:00 - 17:00</option>
                  <option value="17:00 - 18:00">17:00 - 18:00</option>
                  <option value="18:00 - 19:00">18:00 - 19:00</option>
                  <option value="19:00 - 20:00">19:00 - 20:00</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Возрастная группа
                </label>
                <select
                  value={formData.age_group}
                  onChange={(e) =>
                    setFormData({ ...formData, age_group: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="6-8">6-8 лет</option>
                  <option value="9-12">9-12 лет</option>
                  <option value="13-16">13-16 лет</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Максимум студентов
                </label>
                <input
                  type="number"
                  value={formData.max_students}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      max_students: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="1"
                  max="10"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                {editingGroup ? 'Сохранить' : 'Добавить'}
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
