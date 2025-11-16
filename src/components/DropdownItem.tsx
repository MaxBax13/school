import { ChevronDown } from 'lucide-react';

interface DropdownItemProps {
  title: string;
  description: string;
  items: string[];
  isOpen: boolean;
  onToggle: () => void;
}

export function DropdownItem({ title, description, items, isOpen, onToggle }: DropdownItemProps) {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      <button
        onClick={onToggle}
        className="w-full bg-gradient-to-r from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 transition-colors p-6 sm:p-8 flex items-center justify-between"
      >
        <div className="text-left">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
            {title}
          </h3>
          <p className="text-sm sm:text-base text-gray-600">
            {description}
          </p>
        </div>
        <ChevronDown
          className={`w-6 h-6 text-gray-600 transition-transform flex-shrink-0 ml-4 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="bg-white p-6 sm:p-8 border-t border-gray-200">
          <ul className="space-y-3">
            {items.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-blue-600 font-bold mr-3 mt-1">•</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
