import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface HeroProps {
  onEnrollClick: () => void;
  onProgramClick: () => void;
}

export function Hero({ onEnrollClick, onProgramClick }: HeroProps) {
  const [teacherPhoto, setTeacherPhoto] = useState('https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=800');
  const [experienceText, setExperienceText] = useState('10+ лет опыта');

  useEffect(() => {
    loadTeacherPhoto();

    const subscription = supabase
      .channel('teacher-photo-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'teacher_photo' }, () => {
        loadTeacherPhoto();
      })
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function loadTeacherPhoto() {
    try {
      const { data, error } = await supabase
        .from('teacher_photo')
        .select('*')
        .maybeSingle();

      if (error) throw error;

      if (data) {
        const imageUrlWithTimestamp = `${data.image_url}?t=${Date.now()}`;
        setTeacherPhoto(imageUrlWithTimestamp);
        setExperienceText(data.experience_text);
      }
    } catch (error) {
      console.error('Error loading teacher photo:', error);
    }
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-8 sm:py-12 md:py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 sm:mb-16 md:mb-20">
          <div className="text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Подготовка к школе для детей 5-7 лет
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-6 sm:mb-8 leading-relaxed">
              Наш курс - это комплексная подготовка к школе, которая включает в себя все необходимые аспекты для успешного старта вашего ребёнка.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                onClick={onEnrollClick}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 text-white text-base sm:text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
              >
                Записаться на курс
              </button>
              <button
                onClick={onProgramClick}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-blue-600 text-base sm:text-lg font-semibold rounded-lg hover:bg-gray-50 transition-colors border-2 border-blue-600 shadow-md hover:shadow-lg"
              >
                Подробнее о программе
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-8 border-white">
                <img
                  src={teacherPhoto}
                  alt="Преподаватель"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-xl">
                <p className="text-sm font-semibold">{experienceText}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
