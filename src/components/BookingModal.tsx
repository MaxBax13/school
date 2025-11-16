import { useState } from 'react';
import { X } from 'lucide-react';
import { supabase, Group } from '../lib/supabase';

interface BookingModalProps {
  group: Group;
  onClose: () => void;
  onSuccess: () => void;
}

export function BookingModal({ group, onClose, onSuccess }: BookingModalProps) {
  const [formData, setFormData] = useState({
    parentName: '',
    parentPhone: '',
    childName: '',
    childAge: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { error: insertError } = await supabase.from('bookings').insert({
        group_id: group.id,
        parent_name: formData.parentName,
        parent_phone: formData.parentPhone,
        child_name: formData.childName,
        child_age: parseInt(formData.childAge),
        status: 'pending',
      });

      if (insertError) throw insertError;

      onSuccess();
    } catch (err) {
      setError('Ошибка при отправке заявки. Попробуйте еще раз.');
      console.error('Booking error:', err);
    } finally {
      setLoading(false);
    }
  };

  const scheduleText = group.schedule === 'mon_wed'
    ? 'Понедельник, Среда'
    : 'Вторник, Четверг';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 flex justify-between items-center">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Запись в группу</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <div className="bg-blue-50 p-3 sm:p-4 rounded-lg mb-4 sm:mb-6">
            <h3 className="font-semibold text-base sm:text-lg text-gray-900 mb-2">{group.name}</h3>
            <p className="text-xs sm:text-sm text-gray-700">📅 {scheduleText}</p>
            <p className="text-xs sm:text-sm text-gray-700">🕐 {group.time_slot}</p>
            <p className="text-xs sm:text-sm text-gray-700">👶 {group.age_group}</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Имя родителя *
              </label>
              <input
                type="text"
                required
                value={formData.parentName}
                onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Иванова Мария"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Телефон *
              </label>
              <input
                type="tel"
                required
                value={formData.parentPhone}
                onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="+7 (999) 123-45-67"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Имя ребенка *
              </label>
              <input
                type="text"
                required
                value={formData.childName}
                onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Алиса"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Возраст ребенка *
              </label>
              <input
                type="number"
                required
                min="4"
                max="8"
                value={formData.childAge}
                onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="6"
              />
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-2 sm:gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
              >
                {loading ? 'Отправка...' : 'Записаться'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
