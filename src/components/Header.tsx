import { Phone } from 'lucide-react';
import { VkIcon } from './VkIcon';

interface HeaderProps {
  onCallbackClick: () => void;
}

export function Header({ onCallbackClick }: HeaderProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-shrink-0">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              Подготовка к школе
            </h1>
          </div>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            <button
              onClick={() => scrollToSection('programs')}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Программы
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Галерея
            </button>
            <button
              onClick={() => scrollToSection('schedule')}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Расписание
            </button>
            <button
              onClick={() => scrollToSection('certificates')}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Дипломы
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Отзывы
            </button>
          </nav>

          <div className="flex flex-col md:flex-row items-end md:items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-4">
              <a
                href="https://vk.com/razvivashki_smr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 hover:opacity-80 transition-opacity"
                aria-label="ВКонтакте"
              >
                <VkIcon className="w-7 h-7 sm:w-8 sm:h-8" />
              </a>
              <a
                href="https://wa.me/79277383075"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 hover:opacity-80 transition-opacity"
                aria-label="WhatsApp"
              >
                <svg
                  className="w-7 h-7 sm:w-8 sm:h-8"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.784 23.487l4.559-1.456A11.96 11.96 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm5.894 16.981c-.247.696-1.454 1.315-2.003 1.379-.537.064-1.037.242-3.489-.748-3.139-1.267-5.158-4.444-5.315-4.649-.157-.204-1.279-1.703-1.279-3.247 0-1.544.809-2.303 1.096-2.617.287-.314.627-.393.836-.393.209 0 .418.002.601.011.193.009.451-.073.706.539.262.628.892 2.179.971 2.337.079.157.131.341.026.546-.105.204-.157.332-.314.51-.157.179-.331.399-.471.536-.157.157-.321.327-.138.641.183.314.813 1.341 1.746 2.172 1.199 1.067 2.208 1.399 2.522 1.556.314.157.497.131.68-.079.183-.209.785-.916 1-.231.209.314 1.336 1.573 1.573 1.859.236.286.393.419.445.628.052.209.052.837-.195 1.533z"
                    fill="#25D366"
                  />
                </svg>
              </a>
              <a
                href="https://t.me/+79277383075"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 hover:opacity-80 transition-opacity"
                aria-label="Telegram"
              >
                <svg
                  className="w-7 h-7 sm:w-8 sm:h-8"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.693-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.442-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.001.321.023.465.141.121.099.155.232.171.326.016.094.036.308.02.475z"
                    fill="#0088cc"
                  />
                </svg>
              </a>
              <a
                href="tel:+79277383075"
                className="md:hidden flex-shrink-0 hover:opacity-80 transition-opacity"
                aria-label="Позвонить"
              >
                <Phone className="w-7 h-7 text-blue-600" />
              </a>
            </div>
            <button
              onClick={onCallbackClick}
              className="md:hidden text-xs text-blue-600 hover:text-blue-700 font-medium underline"
            >
              перезвонить мне
            </button>
            <div className="hidden md:block text-right min-w-0">
              <a
                href="tel:+79277383075"
                className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors block whitespace-nowrap"
              >
                +7 (927) 738-30-75
              </a>
              <p className="hidden lg:block text-xs text-gray-600 mb-1">с 9:00 до 20:00 по Самаре</p>
              <button
                onClick={onCallbackClick}
                className="hidden lg:block text-sm text-blue-600 hover:text-blue-700 font-medium underline"
              >
                перезвонить мне
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
