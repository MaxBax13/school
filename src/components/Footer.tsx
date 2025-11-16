import { Mail, Phone, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface Group {
  schedule: string;
  time_slot: string;
}

export function Footer() {
  const [scheduleData, setScheduleData] = useState<{
    monWed: string[];
    tueThur: string[];
  }>({ monWed: [], tueThur: [] });

  useEffect(() => {
    async function loadSchedule() {
      const { data: groups } = await supabase
        .from('groups')
        .select('schedule, time_slot')
        .order('time_slot');

      if (groups) {
        const monWed = groups
          .filter(g => g.schedule.includes('mon'))
          .map(g => g.time_slot);

        const tueThur = groups
          .filter(g => g.schedule.includes('tue'))
          .map(g => g.time_slot);

        setScheduleData({
          monWed: [...new Set(monWed)],
          tueThur: [...new Set(tueThur)]
        });
      }
    }

    loadSchedule();
  }, []);

  return (
    <footer className="bg-gray-900 text-gray-300 py-8 sm:py-10 md:py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-7 md:gap-8">
          <div>
            <h3 className="text-white text-base sm:text-lg font-semibold mb-3 sm:mb-4">О нас</h3>
            <p className="text-xs sm:text-sm">
              Профессиональная подготовка детей к школе с индивидуальным подходом к каждому ребенку.
              Развиваем навыки чтения, письма, математики и социальной адаптации.
            </p>
          </div>

          <div>
            <h3 className="text-white text-base sm:text-lg font-semibold mb-3 sm:mb-4">Контакты</h3>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 flex-shrink-0" />
                <span className="text-xs sm:text-sm">+7 (927) 738-30-75</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 flex-shrink-0" />
                <a href="mailto:mariya.vakhrameeva@gmail.com" className="text-xs sm:text-sm break-all hover:text-white transition-colors">
                  mariya.vakhrameeva@gmail.com
                </a>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 flex-shrink-0" />
                <span className="text-xs sm:text-sm">г. Самара Мехзавод квартал 1 д з4</span>
              </div>
            </div>
          </div>

          <div className="sm:col-span-2 md:col-span-1">
            <h3 className="text-white text-base sm:text-lg font-semibold mb-3 sm:mb-4">Расписание</h3>
            <div className="text-xs sm:text-sm space-y-1 sm:space-y-2">
              {scheduleData.monWed.length > 0 && (
                <>
                  <p><strong>Понедельник, Среда:</strong></p>
                  <p>{scheduleData.monWed.join(', ')}</p>
                </>
              )}
              {scheduleData.tueThur.length > 0 && (
                <>
                  <p className="mt-2 sm:mt-3"><strong>Вторник, Четверг:</strong></p>
                  <p>{scheduleData.tueThur.join(', ')}</p>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 sm:mt-7 md:mt-8 pt-6 sm:pt-7 md:pt-8 text-center text-xs sm:text-sm">
          <p>&copy; 2025 Подготовка к школе. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
