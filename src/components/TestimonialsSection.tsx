import { Star, ExternalLink } from 'lucide-react';

const testimonials = [
  {
    text: 'Чудесный учитель. Мой сын ходил на каждое занятие с удовольствием, очень расстроился когда приходилось пропускать по болезни, но после всегда были отработки пропущенного занятия. Обучение проходило легко. Домашней работы задавала немного, только то, что на занятии не успевал доделывать сын. Я очень рада, что мы ходили на занятия именно к Марии Евгеньевне',
    author: 'Мария С.'
  },
  {
    text: 'Посещая занятия, моя дочка получает качественное образование, которое полезно для ее развития. Я очень рада, что нашла именно этот центр, ведь здесь действительно заботятся о том, чтобы дети учились и развивались в самой лучшей обстановке. Ребенок начал читать, писать и рисовать гораздо лучше после посещения этого репетиторского центра. Спасибо вам большое 🙏',
    author: 'Евгения Б.'
  },
  {
    text: 'Хочу выразить благодарность нашему замечательному педагогу Марии Евгеньевне! Дочка не умела читать и писать, Мария Евгеньевна очень быстро научила всему ребенка, дочка с удовольствием ходила на занятия. Спасибо большое за ваш труд! Всем знакомым теперь советую отдавать деток на подготовку только к вам!❤',
    author: 'Ольга В.'
  }
];

export function TestimonialsSection() {
  return (
    <div id="testimonials" className="bg-white py-12 sm:py-16 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Что говорят родители
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8">
            Узнайте почему мне доверяют раннее образование своих детей. Все отзывы можно посмотреть в нашей группе
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://vk.com/topic-216181095_51904127"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-lg transition-colors shadow-lg hover:shadow-xl"
            >
              Отзывы ВКонтакте
              <ExternalLink className="w-5 h-5" />
            </a>
            <a
              href="https://2gis.ru/samara/search/%D1%80%D0%B5%D0%BF%D0%B5%D1%82%D0%B8%D1%82%D0%BE%D1%80%D1%81%D0%BA%D0%B8%D0%B9%20%D1%86%D0%B5%D0%BD%D1%82%D1%80/firm/70000001069375771/tab/reviews?m=50.286261%2C53.309979%2F16.15"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-lg transition-colors shadow-lg hover:shadow-xl"
            >
              Отзывы 2Gis
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-10 sm:mt-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                {testimonial.text}
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900">{testimonial.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
