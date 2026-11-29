
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

function Slider({
    children,
    autoplay = true,
    delay = 4000,
    spaceBetween = 16,
}) {
    return (
        <Swiper
            slidesPerView="auto"
            spaceBetween={spaceBetween}
            modules={[Autoplay, FreeMode, Pagination]}
            freeMode={{
                enabled: true,
                sticky: true,
            }}
            grabCursor
            autoplay={
                autoplay
                    ? {
                          delay,
                          disableOnInteraction: false,
                          pauseOnMouseEnter: true,
                      }
                    : false
            }
        >
            {React.Children.map(children, (child, index) => (
                <SwiperSlide
                    key={index}
                    className="w-fit!"
                >
                    {child}
                </SwiperSlide>
            ))}
        </Swiper>
    );
}

export default Slider;
