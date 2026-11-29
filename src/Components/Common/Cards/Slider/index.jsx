
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode, Pagination } from "swiper/modules";
import React from "react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";


function Slider({
    children,
    products = [],
    autoplay = true,
    delay = 4000,
    spaceBetween = 16,
    slideWidth = "w-70 sm:w-75",
}) {
    return (
        <Swiper
            spaceBetween={spaceBetween}
            slidesPerView="auto"
            modules={[FreeMode, Pagination, Autoplay]}
            freeMode={{
                enabled: true,
                sticky: true,
            }}
            grabCursor={true}
            autoplay={
                autoplay ?
                    {
                        delay,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }
                    : false
            }
        >
         {React.Children.map(children, (child) => (
                <SwiperSlide className={`${slideWidth}!`}>
                    {child}
                </SwiperSlide>
            ))}
        </Swiper>
    )
}

export default Slider