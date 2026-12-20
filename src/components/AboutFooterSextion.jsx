export default function AboutFooterSection() {
  return (
    <section
      id="about"
      className="flex min-h-screen w-full flex-col justify-between bg-sapphire px-6 pt-20 pb-12 text-white md:px-12 lg:px-16 lg:pt-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Заголовок секції */}
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.15em] text-milk/90 uppercase md:text-sm">
            Українські традиції • Ручна робота • Екологічні матеріали
          </p>
          <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-wide text-white uppercase md:text-5xl">
            Гучна Коляда
          </h2>
          <p className="mt-3 font-heading text-lg font-semibold tracking-wider text-milk uppercase md:text-2xl">
            Майстерня різдвяних символів
          </p>
        </div>

        {/* Основний контент: 2 колонки */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          {/* Ліва колонка: текст */}
          <div className="max-w-md space-y-5 text-base leading-relaxed text-milk md:text-lg">
            <p>
              Ми - сімейна майстерня «Гучна Коляда», що відроджує українську традицію різдвяного
              звіздарства у сучасному прочитанні. Усе почалося з першої зірки, створеної дідусем для
              онуки, а переросло у власну справу, де кожен виріб проходить через наші руки.
            </p>
            <p>
              Ми дбаємо про кожну дрібницю: від точної восьмикутної геометрії та пухнастих помпонів
              до яскравої LED-підсвітки й надійного пакування, щоб ваша зірка дарувала світло і
              добро не одне Різдво.
            </p>
          </div>

          {/* Права колонка: фото майстерні */}
          <div className="flex justify-center lg:justify-end">
            <div className="aspect-[4/3] w-full max-w-[460px] overflow-hidden rounded-3xl bg-white/80">
              <img
                src="/images/about-workshop.jpg"
                alt="Майстерня Гучна Коляда"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Футер */}
      <footer className="mx-auto mt-20 flex w-full max-w-6xl flex-col items-center justify-between gap-10 pt-10 md:flex-row md:items-end">
        {/* Логотип і контакти */}
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center md:gap-8">
          <a href="#" className="shrink-0">
            <img
              src="/images/guchna-koliada-logo.png"
              alt="Гучна Коляда"
              className="h-24 w-24 rounded-full object-contain md:h-28 md:w-28"
            />
          </a>

          <div className="space-y-1 text-center text-sm text-milk sm:text-left">
            <p>
              тел.{' '}
              <a href="tel:+380000000000" className="transition hover:text-gold">
                +38 (095) 581-50-14
              </a>
            </p>
            <p>
              <a href="mailto:info@guchnakoliada.com" className="transition hover:text-gold">
                info@guchnakoliada.com
              </a>
            </p>
          </div>
        </div>

        {/* Соцмережі: кремові по дефолту, жовті + zoom out при наведенні */}
        <div className="flex items-center gap-5">
          {/* TikTok */}
          <a
            href="https://www.tiktok.com/@guchnyrieq0?_r=1&_t=ZS-9CMMXGLWPCi"
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
            className="text-milk transition duration-300 hover:scale-90 hover:text-gold"
          >
            <svg className="h-9 w-9" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/guchnakolyada?dmpr=MWR1bm9xaXhiZDUycg=="
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-milk transition duration-300 hover:scale-90 hover:text-gold"
          >
            <svg
              className="h-9 w-9"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <rect x="7" y="7" width="10" height="10" rx="3" />
              <circle cx="12" cy="12" r="2.2" />
              <circle cx="14.8" cy="9.2" r="0.6" fill="currentColor" />
            </svg>
          </a>

          {/* Facebook */}
          {/*        <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="text-milk transition duration-300 hover:scale-90 hover:text-gold"
          >
            <svg
              className="h-9 w-9"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M15 8h-2a2 2 0 0 0-2 2v10" />
              <path d="M9 13h5" />
            </svg>
          </a> */}
        </div>

        {/* Навігація */}
        <nav className="flex flex-col items-center gap-1.5 text-sm text-milk md:items-start">
          <a href="#star-details" className="transition hover:text-gold">
            Про Зірку
          </a>
          <a href="#delivery" className="transition hover:text-gold">
            Оплата і доставка
          </a>
          <a href="#gallery" className="transition hover:text-gold">
            Галерея
          </a>
          <a href="#about" className="transition hover:text-gold">
            Про нас
          </a>
        </nav>
      </footer>
    </section>
  )
}
