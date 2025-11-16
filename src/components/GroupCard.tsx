import { Calendar, Clock, User } from 'lucide-react';
import { Group } from '../lib/supabase';

interface GroupCardProps {
  group: Group;
  bookedCount: number;
  onBook: (group: Group) => void;
}

const DAY_NAMES: Record<string, string> = {
  'mon': 'Понедельник',
  'tue': 'Вторник',
  'wed': 'Среда',
  'thu': 'Четверг',
  'fri': 'Пятница',
  'sat': 'Суббота',
  'sun': 'Воскресенье',
};

export function GroupCard({ group, onBook }: GroupCardProps) {
  const scheduleText = group.schedule
    .split(',')
    .map(day => DAY_NAMES[day.trim()] || day)
    .join(', ');

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-5 md:p-6 hover:shadow-lg transition-shadow">
      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">{group.name}</h3>

      <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
        <div className="flex items-center text-gray-700">
          <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-blue-600 flex-shrink-0" />
          <span className="text-sm sm:text-base">{scheduleText}</span>
        </div>

        <div className="flex items-center text-gray-700">
          <Clock className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-green-600 flex-shrink-0" />
          <span className="text-sm sm:text-base">{group.time_slot}</span>
        </div>

        <div className="flex items-center text-gray-700">
          <User className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-purple-600 flex-shrink-0" />
          <span className="text-sm sm:text-base">{group.age_group}</span>
        </div>

      </div>

      {group.description && (
        <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4">{group.description}</p>
      )}

      <button
        onClick={() => onBook(group)}
        className="w-full py-2.5 sm:py-3 px-3 sm:px-4 text-sm sm:text-base rounded-lg font-semibold transition-colors bg-blue-600 text-white hover:bg-blue-700"
      >
        Записаться
      </button>
    </div>
  );
}
