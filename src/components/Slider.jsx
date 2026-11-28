
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";

function Slider({ slides = [] }) {
  const [swiperInstance, setSwiperInstance] = useState(null);

  if (!slides.length) {
    return null;
  }

  const hasMultipleSlides = slides.length > 1;

  return (
    <section className="relative w-full overflow-hidden">
      <Swiper
        modules={hasMultipleSlides ? [Autoplay] : []}
        onSwiper={setSwiperInstance}
        slidesPerView={1}
        loop={hasMultipleSlides}
        allowTouchMove={hasMultipleSlides}
        autoplay={
          hasMultipleSlides
            ? {
                delay: 5000,
                disableOnInteraction: false,
              }
            : false
        }
        className="w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-[390px] w-full overflow-hidden bg-[#08B3D0] sm:h-[450px] md:h-auto">

              {/* ORIGINAL IMAGE */}
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 h-full w-full object-cover object-[67%_center] md:static md:h-auto md:object-contain md:object-center"
              />

              {/* TEXT */}
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 px-10 text-center md:inset-auto md:left-[7%] md:top-1/2 md:w-[42%] md:-translate-y-1/2 md:items-start md:px-0 md:text-left">
                <p className="text-xs font-bold text-white md:text-sm">
                  {slide.subtitle}
                </p>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-4xl lg:text-5xl">
                  {slide.title}
                </h1>

                <p className="max-w-[280px] text-sm font-bold leading-5 text-white md:max-w-[350px] md:text-base">
                  {slide.description}
                </p>

                <button
                  type="button"
                  className="mt-1 rounded-sm bg-[#2DC071] px-7 py-3 text-sm font-bold text-white"
                >
                  {slide.buttonText}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* NAVIGATION */}
      {hasMultipleSlides && (
        <>
          <button
            type="button"
            onClick={() => swiperInstance?.slidePrev()}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 z-20 -translate-y-1/2 text-white md:left-6"
          >
            <ChevronLeft size={32} />
          </button>

          <button
            type="button"
            onClick={() => swiperInstance?.slideNext()}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 z-20 -translate-y-1/2 text-white md:right-6"
          >
            <ChevronRight size={32} />
          </button>
        </>
      )}
    </section>
  );
}

export default Slider;
