import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import { MoveLeft, MoveRight } from 'lucide-react'

import 'swiper/css'
import 'swiper/css/pagination'

const GALLERY_ITEMS = [
  { id: 1, src: '/images/gallery-1.jpg', alt: 'Вертепна зірка — фото 1' },
  { id: 2, src: '/images/gallery-2.jpg', alt: 'Вертепна зірка — фото 2' },
  { id: 3, src: '/images/gallery-3.jpg', alt: 'Вертепна зірка — фото 3' },
  { id: 4, src: '/images/gallery-4.jpg', alt: 'Вертепна зірка — фото 4' },
]

export default function GallerySection() {
  const [prevEl, setPrevEl] = useState(null)
  const [nextEl, setNextEl] = useState(null)

  return (
    <section
      id="gallery"
      className="w-full bg-sapphire px-6 py-20 text-white md:px-12 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Заголовок секції */}
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.15em] text-white/90 uppercase md:text-sm">
            Українські традиції • Ручна робота • Екологічні матеріали
          </p>
          <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-wide text-white uppercase md:text-5xl">
            Галерея
          </h2>
        </div>

        {/* Стрілки навігації */}
        <div className="mt-12 flex items-center justify-center gap-10">
          <button
            ref={setPrevEl}
            type="button"
            aria-label="Попереднє фото"
            className="cursor-pointer text-white transition hover:text-gold disabled:opacity-40"
          >
            <MoveLeft className="h-8 w-8 stroke-[1.5]" />
          </button>

          <button
            ref={setNextEl}
            type="button"
            aria-label="Наступне фото"
            className="cursor-pointer text-white transition hover:text-gold disabled:opacity-40"
          >
            <MoveRight className="h-8 w-8 stroke-[1.5]" />
          </button>
        </div>

        {/* Карусель Swiper */}
        <div className="mt-8">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            navigation={{ prevEl, nextEl }}
            pagination={{
              el: '.gallery-pagination',
              clickable: true,
            }}
          >
            {GALLERY_ITEMS.map(item => (
              <SwiperSlide key={item.id}>
                <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl bg-white/80">
                  <img src={item.src} alt={item.alt} className="h-full w-full object-cover" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Точки пагінації */}
          <div className="gallery-pagination mt-8 flex items-center justify-center gap-3" />
        </div>
      </div>
    </section>
  )
}
