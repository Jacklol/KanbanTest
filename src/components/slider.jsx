import React, { useEffect, useState, useRef } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"
import "swiper/scss"
import { HeroSearch } from "./hero-search"
import { ClosePopupLine } from "../assets/svgs/close-popup-line"
import YouTube from "react-youtube"

export const Slider = ({
    images,
    setShowSearch,
    toggleLockClass,
    youtubeSrc,
}) => {
    const [isPopupOpen, setIsPopupOpen] = useState(false)
    const [selectedSlideIndex, setSelectedSlideIndex] = useState(null)
    const [isVideoPlaying, setIsVideoPlaying] = useState(false)
    const [screenWidthHorizontal, setScreenWidthHorizontal] = useState(false)
    const [screenWidthVertical, setScreenWidthVertical] = useState(true)

    const [screenWidth, setScreenWidth] = useState(window.innerWidth)
    const [screenHeight, setScreenHeight] = useState(window.innerHeight)
    const videoOpts = {
        playerVars: {
            fs: 1,
        },
    }

    const sliderRef = useRef(null)

    useEffect(() => {
        const handleResize = () => {
            setScreenWidth(window.innerWidth)
            setScreenHeight(window.innerHeight)
        }
        window.addEventListener("resize", handleResize)
        setScreenWidth(window.innerWidth)
        setScreenHeight(window.innerHeight)

        const checkScreenConditions = () => {
            if (screenWidth < screenHeight) {
                setScreenWidthVertical(true)
                setScreenWidthHorizontal(false)
            } else if (screenHeight < screenWidth) {
                setScreenWidthHorizontal(true)
                setScreenWidthVertical(false)
            }
        }
        checkScreenConditions()

        const handleOutsideClick = (e) => {
            if (
                sliderRef.current &&
                !sliderRef.current.contains(e.target) &&
                isVideoPlaying
            ) {
                setIsVideoPlaying(false)
            }
        }
        window.addEventListener("click", handleOutsideClick)

        return () => {
            window.removeEventListener("resize", handleResize)
            window.removeEventListener("click", handleOutsideClick)
        }
    }, [screenWidth, screenHeight, isVideoPlaying])

    const openPopup = (index) => {
        setSelectedSlideIndex(index)
        setIsPopupOpen(true)
        toggleLockClass(true)
    }

    const closePopup = () => {
        setIsPopupOpen(false)
        setSelectedSlideIndex(null)
        toggleLockClass(false)
    }

    return (
        <>
            <Swiper
                spaceBetween={0}
                modules={[Pagination, Navigation]}
                pagination={{ clickable: true }}
                navigation={{
                    prevEl: ".swiper-button-prev",
                    nextEl: ".swiper-button-next",
                }}
                className='home_page-hero'
                ref={sliderRef}
            >
                {images.map((img, i) => (
                    <SwiperSlide key={i}>
                        {img.type === "image" ? (
                            <img
                                src={img.src}
                                className='slider__image'
                                alt={`slider-${i}`}
                                onClick={() => openPopup(i)}
                            />
                        ) : img.type === "youtube" ? (
                            <div className='swiper-youtube'>
                                <YouTube
                                    videoId={img.src}
                                    opts={videoOpts}
                                    onPause={() => {
                                        setIsVideoPlaying(false)
                                    }}
                                />
                            </div>
                        ) : null}
                    </SwiperSlide>
                ))}
                <div className='swiper-button-prev' />
                <div className='swiper-button-next' />
                <HeroSearch
                    setShowSearch={setShowSearch}
                    toggleLockClass={toggleLockClass}
                />
            </Swiper>

            {isPopupOpen && screenWidthVertical && (
                <div className='home_page-hero-popup'>
                    <div className='home_page-hero-popup'>
                        <div className='home_page-hero-popup-overflow'>
                            <div
                                class='search-menu-item-preferences-close'
                                onClick={closePopup}
                            >
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    width='17'
                                    height='17'
                                    viewBox='0 0 17 17'
                                >
                                    <g
                                        id='cancel'
                                        transform='translate(-2209 1344.999)'
                                    >
                                        <g
                                            id='Сгруппировать_39'
                                            data-name='Сгруппировать 39'
                                            transform='translate(2209 -1344.999)'
                                        >
                                            <path
                                                id='Контур_32'
                                                data-name='Контур 32'
                                                d='M9.439,8.5l7.366-7.366A.664.664,0,1,0,15.866.2L8.5,7.562,1.133.2a.664.664,0,1,0-.939.939L7.561,8.5.194,15.867a.664.664,0,0,0,.939.939L8.5,9.44l7.366,7.366a.664.664,0,0,0,.939-.939Z'
                                                transform='translate(0 -0.001)'
                                            ></path>
                                        </g>
                                    </g>
                                </svg>
                            </div>
                            <div className='home_page-hero-popup-content'>
                                <h3>Фото. Видео</h3>
                                <img
                                    src={images[selectedSlideIndex]}
                                    alt={`home_page-hero-popup-${selectedSlideIndex}`}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {isPopupOpen && screenWidthHorizontal && (
                <div
                    className='home_page-hero-popup'
                    style={{ height: "100vh", width: "100vw" }}
                >
                    <div
                        className='home_page-hero-popup'
                        style={{ height: "100vh)", width: "100vw" }}
                    >
                        <div onClick={closePopup}>
                            <ClosePopupLine />
                        </div>
                        <div
                            className='home_page-hero-popup-content horizontal'
                            style={{ height: "100%", width: "100%" }}
                        >
                            <Swiper
                                spaceBetween={0}
                                modules={[Pagination]}
                                pagination={{ clickable: true }}
                                className='home_page-hero'
                                onSlideChange={() => {
                                    if (isVideoPlaying) {
                                        setIsVideoPlaying(false)
                                    }
                                }}
                            >
                                {images.map((img, i) => (
                                    <SwiperSlide key={i}>
                                        {img.type === "image" ? (
                                            <img
                                                src={img.src}
                                                className='slider__image'
                                                alt={`slider-${i}`}
                                            />
                                        ) : img.type === "youtube" ? (
                                            <div className='swiper-youtube'>
                                                <YouTube
                                                    videoId={img.src}
                                                    opts={videoOpts}
                                                    onPlay={() => {
                                                        setIsVideoPlaying(true)
                                                    }}
                                                    onPause={() => {
                                                        setIsVideoPlaying(false)
                                                    }}
                                                />
                                            </div>
                                        ) : null}
                                    </SwiperSlide>
                                ))}
                                <HeroSearch
                                    setShowSearch={setShowSearch}
                                    toggleLockClass={toggleLockClass}
                                />
                            </Swiper>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Slider
