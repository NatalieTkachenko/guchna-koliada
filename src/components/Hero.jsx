export default function Hero({ onOrderClick, onVideoClick }) {
  return (
    <section
      id="star"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-sapphire"
    >
      {/* Фоновое изображение */}
      <img
        src="/images/gif.gif"
        alt="Вертепна зірка Гучна Коляда"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Градиентное затемнение для контраста текста и шапки */}
      <div className="absolute inset-0 bg-gradient-to-b from-sapphire/60 via-sapphire/25 to-sapphire/80" />

      {/* Header */}
      <header className="relative z-10 flex w-full items-center justify-between px-6 py-5 md:px-12 lg:px-16">
        <a href="#" className="shrink-0">
          <img
            src="/images/logo.png"
            alt="Гучна Коляда"
            className="h-24 w-24 rounded-full object-contain md:h-36 md:w-36"
          />
        </a>

        <div className="flex items-center gap-6 md:gap-10">
          <nav className="hidden items-center gap-8 text-sm font-medium tracking-wider text-white uppercase md:flex">
            <a href="#star-details" className="transition hover:text-gold">
              Зірка
            </a>
            <a href="#gallery" className="transition hover:text-gold">
              Галерея
            </a>
            <a href="#delivery" className="transition hover:text-gold">
              Доставка
            </a>
            <a href="#about" className="transition hover:text-gold">
              Про нас
            </a>
          </nav>

          <button
            onClick={onOrderClick}
            className="cursor-pointer rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-sapphire transition hover:brightness-105 md:px-6"
          >
            Замовити Зірку
          </button>
        </div>
      </header>

      {/* Основной контент Hero */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start px-6 pb-16 pt-32 md:px-12 md:pb-20 lg:px-16">
        <h1 className="font-heading text-4xl font-extrabold tracking-wide text-white uppercase drop-shadow-md sm:text-5xl md:text-6xl lg:text-7xl">
          Вертепна Зірка
        </h1>

        <p className="mt-4 max-w-2xl font-heading text-lg font-bold tracking-wide text-white/95 uppercase drop-shadow sm:text-2xl md:text-3xl">
          Заряди своє Різдво гучною колядою!
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4 md:mt-14 md:gap-6">
          <button
            onClick={onOrderClick}
            className="cursor-pointer rounded-full bg-gold px-8 py-4 font-heading text-lg font-extrabold text-sapphire shadow-lg transition hover:scale-[1.02] hover:brightness-105 md:px-10 md:text-xl"
          >
            Замовити Зірку
          </button>

          {/*<button
            onClick={onVideoClick}
            className="cursor-pointer rounded-full bg-gold px-8 py-4 font-heading text-lg font-extrabold text-sapphire shadow-lg transition hover:scale-[1.02] hover:brightness-105 md:px-10 md:text-xl"
          >
            Переглянути відео
          </button>*/}
        </div>
      </div>
    </section>
  )
}
