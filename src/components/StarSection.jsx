import { useState } from 'react'

const IMAGES = [
  '/images/star-1.jpg',
  '/images/star-2.jpg',
  '/images/star-3.jpg',
  '/images/star-4.jpg',
]

export default function StarSection({ onOrderClick }) {
  const [activeImage, setActiveImage] = useState(IMAGES[0])

  return (
    <section id="star-details" className="w-full bg-milk px-6 py-20 md:px-12 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Заголовок секції */}
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.15em] text-sapphire uppercase md:text-sm">
            Українські традиції • Ручна робота • Екологічні матеріали
          </p>
          <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-wide text-sapphire uppercase md:text-5xl">
            Вертепна Зірка
          </h2>
        </div>

        {/* Основний контент: 2 колонки */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          {/* Ліва колонка: текст, ціна, кнопка */}
          <div className="flex flex-col items-start">
            <p className="max-w-md text-lg leading-relaxed text-sapphire">
              Створена вручну з натуральних екологічних матеріалів за давніми українськими
              традиціями колядування. Ця восьмикутна Вертепна Зірка зберігає нашу історичну пам'ять.
              Вона наповнить оселю живим теплом та принесе у кожен дім світло Різдва й енергію
              добра.
            </p>

            <p className="mt-10 font-heading text-2xl font-bold text-sapphire md:text-3xl">
              ЦІНА: <span className="font-extrabold">5 000 грн</span>
            </p>

            <button
              onClick={onOrderClick}
              className="mt-6 cursor-pointer rounded-full bg-gold px-10 py-4 font-heading text-xl font-extrabold text-sapphire transition hover:scale-[1.02] hover:brightness-105"
            >
              Замовити Зірку
            </button>
          </div>

          {/* Права колонка: галерея */}
          <div className="flex flex-col items-center gap-5">
            {/* Головне фото */}
            <div className="aspect-square w-full max-w-[440px] overflow-hidden rounded-3xl bg-sapphire/50">
              <img
                src={activeImage}
                alt="Вертепна Зірка"
                className="h-full w-full object-cover transition duration-300"
              />
            </div>

            {/* 4 мініатюри */}
            <div className="grid w-full max-w-[440px] grid-cols-4 gap-3 sm:gap-4">
              {IMAGES.map((img, index) => {
                const isActive = activeImage === img
                return (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`aspect-square cursor-pointer overflow-hidden rounded-2xl bg-sapphire/50 transition ${
                      isActive
                        ? 'ring-3 ring-gold ring-offset-2 ring-offset-milk'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Вертепна Зірка фото ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
