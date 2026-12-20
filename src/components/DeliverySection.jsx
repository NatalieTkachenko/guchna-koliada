export default function DeliverySection() {
  return (
    <section id="delivery" className="w-full bg-milk px-6 py-20 md:px-12 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Заголовок секции */}
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.15em] text-sapphire uppercase md:text-sm">
            Надійне пакування • Швидка відправка • По всій Україні
          </p>
          <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-wide text-sapphire uppercase md:text-5xl">
            Оплата Доставка
          </h2>
        </div>

        {/* Основной контент: 2 колонки */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          {/* Левая колонка: текст */}
          <div className="space-y-4 text-lg leading-relaxed text-sapphire">
            <p>
              <strong className="font-bold">Посилене пакування без ризиків.</strong> Кожну зірку ми
              пакуємо у щільну коробку, щоб жоден промінь, стрічка чи помпон не прим'ялися в дорозі.
            </p>

            <p>
              <strong className="font-bold">Зручний розбірний держак.</strong> Дерев'яний тримач
              легко знімається. В розібраному вигляді Зірку легко і зручно зберігати.
            </p>

            <p>
              <strong className="font-bold">Доставка по всій Україні та зручна оплата.</strong>{' '}
              Відправляємо Новою Поштою та Укрпоштою протягом 1–2 днів.
            </p>
          </div>

          {/* Правая колонка: фото упаковки / доставки */}
          <div className="flex justify-center lg:justify-end">
            <div className="aspect-[4/3] w-full max-w-[440px] overflow-hidden rounded-3xl bg-sapphire/50">
              <img
                src="/images/delivery.jpg"
                alt="Пакування та доставка Вертепної Зірки"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
