import React from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination } from "swiper/modules"
import "swiper/scss"
import { HeroSearch } from "./hero-search"

export const Slider = ({ images, setShowSearch, toggleLockClass }) => {
    return (
        <Swiper
            spaceBetween={0}
            modules={[Pagination]}
            pagination={{ clickable: true }}
            className='home_page-hero'
        >
            {images.map((src, i) => (
                <SwiperSlide key={i}>
                    <img
                        src={src}
                        className='slider__image'
                        alt={`slider-${i}`}
                    />
                </SwiperSlide>
            ))}
            <HeroSearch
                setShowSearch={setShowSearch}
                toggleLockClass={toggleLockClass}
            />
        </Swiper>
    )
}

export default Slider
