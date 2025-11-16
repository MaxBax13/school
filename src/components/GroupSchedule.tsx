import { useEffect, useState } from 'react';
import { supabase, Group, Booking } from '../lib/supabase';
import { GroupCard } from './GroupCard';

interface GroupScheduleProps {
  onBookClick: (group: Group) => void;
}

const DAYS = [
  { code: 'mon', label: 'Пн', fullLabel: 'Понедельник', color: 'blue' },
  { code: 'tue', label: 'Вт', fullLabel: 'Вторник', color: 'green' },
  { code: 'wed', label: 'Ср', fullLabel: 'Среда', color: 'blue' },
  { code: 'thu', label: 'Чт', fullLabel: 'Четверг', color: 'green' },
  { code: 'fri', label: 'Пт', fullLabel: 'Пятница', color: 'purple' },
  { code: 'sat', label: 'Сб', fullLabel: 'Суббота', color: 'orange' },
  { code: 'sun', label: 'Вс', fullLabel: 'Воскресенье', color: 'red' },
];

export function GroupSchedule({ onBookClick }: GroupScheduleProps) {
  const [groups, setGroups] = useState<Group[]>([]);
  const [bookingCounts, setBookingCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGroups();
  }, []);

  async function loadGroups() {
    try {
      const { data: groupsData, error: groupsError } = await supabase
        .from('groups')
        .select('*')
        .order('schedule', { ascending: true })
        .order('time_slot', { ascending: true });

      if (groupsError) throw groupsError;

      const { data: bookingsData, error: bookingsError } = await supabase
        .from('bookings')
        .select('group_id, status');

      if (bookingsError) throw bookingsError;

      const counts: Record<string, number> = {};
      (bookingsData as Booking[])?.forEach((booking) => {
        if (booking.status !== 'cancelled') {
          counts[booking.group_id] = (counts[booking.group_id] || 0) + 1;
        }
      });

      setGroups(groupsData as Group[] || []);
      setBookingCounts(counts);
    } catch (error) {
      console.error('Error loading groups:', error);
    } finally {
      setLoading(false);
    }
  }

  function getDayLabels(schedule: string): string {
    const dayCodes = schedule.split(',');
    return dayCodes
      .map(code => DAYS.find(d => d.code === code)?.fullLabel || code)
      .join(' / ');
  }

  const groupedByDay: Record<string, Group[]> = {};
  DAYS.forEach(day => {
    groupedByDay[day.code] = groups.filter(g => g.schedule.split(',').includes(day.code));
  });

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10 md:py-12">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-blue-600"></div>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-600">Загрузка расписания...</p>
        </div>
      </div>
    );
  }

  return (
    <div id="schedule" className="max-w-6xl mx-auto px-4 py-8 sm:py-10 md:py-12">
      <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-8 sm:mb-10">
        Расписание групп и запись
      </h2>

      {DAYS.map(day => {
        const dayGroups = groupedByDay[day.code];
        if (dayGroups.length === 0) return null;

        return (
          <div key={day.code} className="mb-10 sm:mb-12">
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6 flex flex-wrap items-center gap-2">
              <span className={`bg-${day.color}-100 text-${day.color}-800 px-3 py-1 text-sm sm:text-base rounded-lg`}>
                {day.fullLabel}
              </span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              {dayGroups.map((group) => (
                <GroupCard
                  key={group.id}
                  group={group}
                  bookedCount={bookingCounts[group.id] || 0}
                  onBook={onBookClick}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
