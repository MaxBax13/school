import { useState } from 'react';
import { BookOpen, Users, Clock, FileText, Calculator, Brain, MessageCircle } from 'lucide-react';
import { DropdownItem } from './DropdownItem';

export function ProgramSection() {
  const [openDropdowns, setOpenDropdowns] = useState<{ [key: number]: boolean }>({});

  const toggleDropdown = (index: number) => {
    setOpenDropdowns(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const dropdownData = [
    {
      title: 'Обучение счёту',
      description: 'Решение примеров и задач, умение считать, знакомство с геометрическими фигурами и числовым отрезком.',
      items: [
        'Изучение цифр',
        'Счёт до 10',
        'Геометрические фигуры',
        'Числовой отрезок',
        'Равенства и неравенства',
        'Сложение и вычитание',
        'Решение задач'
      ]
    },
    {
      title: 'Развитие мышления',
      description: 'Формирование навыков сравнения, обобщения, классификации. Развитие наглядно-действенного, словесно-логического и творческого мышления.',
      items: [
        'Игры на развитие логики',
        'Развитие пространственного мышления',
        'Конструирование',
        'Развитие памяти и внимания'
      ]
    },
    {
      title: 'Обучение чтению',
      description: 'Изучение гласных и согласных. Развитие фонематического слуха (определение места звука в слове). Деление слов на слоги, постановка ударения. Чтение простых текстов.',
      items: [
        'Звуки и буквы',
        'Слоги и слова',
        'Предложения и тексты',
        'Развитие фонематического слуха',
        'Развитие речи'
      ]
    },
    {
      title: 'Подготовка к письму',
      description: 'Развитие мелкой моторики с помощью специально подобранных упражнений и заданий.',
      items: [
        'Пальчиковая гимнастика',
        'Раскрашивание',
        'Линии и штриховки',
        'Графомоторные дорожки',
        'Прописи'
      ]
    },
    {
      title: 'Знания об окружающем мире',
      description: 'Формирование представлений об окружающей среде. На занятиях поговорим о животных, птицах, климате, времени и других важных вещах.',
      items: [
        'Законы природы',
        'Цвета',
        'Опыты и изобретения'
      ]
    },
    {
      title: 'Основы безопасного поведения',
      description: 'Формирование представлений о правилах безопасного поведения в общественных местах и дома.',
      items: [
        'На улице, в школе, дома'
      ]
    },
    {
      title: 'Психоэмоциональная готовность',
      description: 'Формирование у ребенка готовности к новой социальной позиции школьника.',
      items: [
        'Я — будущий первоклассник',
        'Знакомство со школой и школьными правилами',
        'Развитие произвольности внимания и поведения',
        'Развитие коммуникационных навыков'
      ]
    }
  ];
  return (
    <div id="programs" className="bg-white py-12 sm:py-16 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Программа обучения
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Наша программа разработана так, чтобы быть увлекательной, комплексной и веселой, готовя вашего ребёнка к академическим успехам.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 sm:p-8 rounded-xl shadow-lg text-center">
            <div className="bg-blue-600 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">72 урока</h3>
            <p className="text-sm sm:text-base text-gray-600">
              Полный курс подготовки
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 sm:p-8 rounded-xl shadow-lg text-center">
            <div className="bg-green-600 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <Users className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">До 6 человек</h3>
            <p className="text-sm sm:text-base text-gray-600">
              В группе
            </p>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 sm:p-8 rounded-xl shadow-lg text-center">
            <div className="bg-amber-600 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <Clock className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">60 минут</h3>
            <p className="text-sm sm:text-base text-gray-600">
              Длительность урока
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-10 sm:mt-12 md:mt-16">
          <div className="bg-white border border-gray-200 p-6 sm:p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-rose-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <FileText className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Чтение и письмо</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Развитие грамотности через увлекательные и интерактивные занятия, от фонетики до творческого рассказывания историй.
            </p>
          </div>

          <div className="bg-white border border-gray-200 p-6 sm:p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-cyan-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <Calculator className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Математика и логика</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Создание прочной основы в счете и решении задач с помощью практических игр и головоломок.
            </p>
          </div>

          <div className="bg-white border border-gray-200 p-6 sm:p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-violet-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Развитие когнитивных навыков</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Улучшение памяти, внимания и критического мышления, необходимых для успеха в школе.
            </p>
          </div>

          <div className="bg-white border border-gray-200 p-6 sm:p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-emerald-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Развитие речи</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Расширение словарного запаса, улучшение произношения и коммуникативных навыков.
            </p>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 md:mt-16 max-w-4xl mx-auto space-y-4">
          {dropdownData.map((dropdown, index) => (
            <DropdownItem
              key={index}
              title={dropdown.title}
              description={dropdown.description}
              items={dropdown.items}
              isOpen={openDropdowns[index] || false}
              onToggle={() => toggleDropdown(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
