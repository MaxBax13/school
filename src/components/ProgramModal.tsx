import { X, BookOpen, Brain, Pencil, Calculator, Users, Globe } from 'lucide-react';

interface ProgramModalProps {
  onClose: () => void;
}

export function ProgramModal({ onClose }: ProgramModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 flex justify-between items-center">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Программа курса</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 sm:p-6 md:p-8">
          <div className="mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 sm:mb-4">
              Комплексная подготовка к школе
            </h3>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              Наша программа разработана с учетом требований современной школы и включает все
              необходимые направления для успешного старта обучения.
            </p>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0">
                <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Обучение чтению</h4>
                <p className="text-sm sm:text-base text-gray-600">
                  Знакомство с буквами, слогами, развитие навыков беглого чтения и понимания
                  прочитанного текста.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0">
                <Pencil className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Подготовка руки к письму</h4>
                <p className="text-sm sm:text-base text-gray-600">
                  Развитие мелкой моторики, правильная постановка руки, написание печатных и
                  письменных букв.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0">
                <Calculator className="w-8 h-8 sm:w-10 sm:h-10 text-purple-600" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Математика</h4>
                <p className="text-sm sm:text-base text-gray-600">
                  Счет, решение простых примеров, знакомство с геометрическими фигурами, развитие
                  логического мышления.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0">
                <Brain className="w-8 h-8 sm:w-10 sm:h-10 text-amber-600" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Развитие речи</h4>
                <p className="text-sm sm:text-base text-gray-600">
                  Расширение словарного запаса, развитие связной речи, умение составлять рассказы,
                  правильное произношение.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0">
                <Users className="w-8 h-8 sm:w-10 sm:h-10 text-red-600" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Социальная адаптация</h4>
                <p className="text-sm sm:text-base text-gray-600">
                  Развитие навыков общения, работа в группе, умение слушать и выполнять задания,
                  взаимодействие со сверстниками.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0">
                <Globe className="w-8 h-8 sm:w-10 sm:h-10 text-teal-600" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Окружающий мир</h4>
                <p className="text-sm sm:text-base text-gray-600">
                  Знания о природе, временах года, животных и растениях, базовые представления о
                  мире вокруг нас.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-blue-50 rounded-lg">
            <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">
              Формат занятий
            </h4>
            <ul className="space-y-2 text-sm sm:text-base text-gray-700">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Продолжительность: 1,5 часа (с переменами и активностями)</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Частота: 2 раза в неделю (понедельник-среда или вторник-четверг)</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Размер группы: до 8 детей для индивидуального подхода</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Возраст: дети 5-7 лет</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 sm:mt-8">
            <button
              onClick={onClose}
              className="w-full px-6 py-3 sm:py-4 text-sm sm:text-base bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Записаться на курс
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
