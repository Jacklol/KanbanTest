import React, { useEffect, useState } from "react"
import {
    Button,
    Card,
    Checkbox,
    Footer,
    Header,
    ImageBlock,
    Input,
    Slider,
} from "./components"
import sliderImage1 from "./assets/images/slider/1.png"
import sliderImage2 from "./assets/images/slider/1.png"
import sliderImage3 from "./assets/images/slider/1.png"
import sliderImage4 from "./assets/images/slider/1.png"
import sliderImage5 from "./assets/images/slider/1.png"
import boomImage from "./assets/images/boom.png"
import cocktailImage from "./assets/images/cocktail.png"
import icecreamImage from "./assets/images/icecream.png"
import ad1Image from "./assets/images/ad-1.png"
import ad2Image from "./assets/images/ad-2.png"
import ad3Image from "./assets/images/ad-3.png"
import { ScrollUpToTopArrow } from "./components/scroll-up-to-top"
import { MapButton } from "./components/map-btn"
import SettingsButton from "./components/settings-button"
// import FavoriteButton from "./components/favorite-button"
import { YandexMap } from "./components/yandex-map"
import { EventsCards } from "./components/events-cards"

export const App = () => {
    const [isLocked, setIsLocked] = useState(false)
    const [showAdd, setShowAdd] = useState(false)
    useEffect(() => {
        if (isLocked) {
            document.documentElement.classList.add("lock")
        } else {
            document.documentElement.classList.remove("lock")
        }
        return () => {
            document.documentElement.classList.remove("lock")
        }
    }, [isLocked])

    const toggleLockClass = () => {
        setIsLocked(!isLocked)
    }

    const handleScrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        })
    }
    const [scrollActive, setScrollActive] = useState(false)
    useEffect(() => {
        const handleScroll = () => {
            const scrollTop =
                window.pageYOffset || document.documentElement.scrollTop
            setScrollActive(scrollTop >= 200)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])
    const [isAuth, setIsAuth] = useState(false)
    useEffect(() => {
        if (window.location.pathname.includes("/auth")) {
            setIsAuth(true)
        }
    }, [])
    const [menuToggleOpen, setMenuToggleOpen] = useState(false)
    const [isMapOpen, setIsMapOpen] = useState(false)
    const setMapOpen = () => {
        setIsMapOpen(!isMapOpen)
    }

    const [showFilter, setShowFilter] = useState(false)
    const [showSearch, setShowSearch] = useState(false)
    return (
        <>
            {/* <FavoriteButton /> */}
            <div className='global-container'>
                {!menuToggleOpen && (
                    <section className='home__ad home__ad--1'>
                        <div className='container'>
                            <a
                                href='https://yudginstudio.com'
                                target='_blank'
                                rel='noopener noreferrer'
                            >
                                <img
                                    src={ad1Image}
                                    className='home__ad-image'
                                    alt='home-ad-1'
                                />
                            </a>
                        </div>
                    </section>
                )}
                <Header
                    isAuth={isAuth}
                    menuToggleOpen={menuToggleOpen}
                    setMenuToggleOpen={setMenuToggleOpen}
                    showFilter={showFilter}
                    setShowFilter={setShowFilter}
                    showSearch={showSearch}
                    setShowSearch={setShowSearch}
                    toggleLockClass={toggleLockClass}
                    showAdd={showAdd}
                    setShowAdd={setShowAdd}
                />
                <main>
                    <Slider
                        images={[
                            sliderImage1,
                            sliderImage2,
                            sliderImage3,
                            sliderImage4,
                            sliderImage5,
                        ]}
                        isAuth={isAuth}
                        setShowSearch={setShowSearch}
                        toggleLockClass={toggleLockClass}
                    />

                    <section>
                        <div className='container'>
                            <h1 className='mt-10'>
                                Стань членом
                                <br />
                                клуба
                                <br />
                                БРОНИРУЙ и
                                <br />
                                ИГРАЙ
                            </h1>
                            <h2 className='mt-5'>
                                Создай профиль члена клуба и
                                <br />
                                получи доступ к лучшим
                                <br />
                                услугам, источникам
                            </h2>
                        </div>
                    </section>

                    <section>
                        <div className='container'>
                            <ImageBlock
                                className='mb-10 mt-25'
                                src={boomImage}
                            />
                            <div className='row mb-10'>
                                <div className='col'>
                                    <ImageBlock src={icecreamImage} />
                                </div>
                                <div className='col'>
                                    <ImageBlock video='#' src={cocktailImage} />
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className='bg-green pt-10 pb-20'>
                        <div className='container'>
                            <h2 className='h1 mb-25'>Заголовок</h2>
                            <div className='row'>
                                <EventsCards />
                            </div>
                            <Button className='home__show-all-button mt-20'>
                                Показать все
                            </Button>
                        </div>
                    </section>
                    <section className='home__ad home__ad--2'>
                        <div className='container'>
                            <a
                                href='https://yudginstudio.com'
                                target='_blank'
                                rel='noopener noreferrer'
                            >
                                <img
                                    src={ad2Image}
                                    className='home__ad-image'
                                    alt='home-ad-2'
                                />
                            </a>
                        </div>
                    </section>
                    <section className='bg-green pt-15 pb-20'>
                        <div className='container'>
                            <p className='text-center mb-15'>
                                <strong>
                                    Подпишитесь на нашу
                                    <br />
                                    рассылку
                                </strong>
                            </p>
                            <p className='text-center'>
                                Следите за последними новостями о компаниях и
                                продуктах из мира гольфа
                                <br />и получите скидку 15%
                            </p>
                            <form>
                                <Input
                                    className='mt-10 mb-25'
                                    placeholder='E-mail'
                                />
                                <Checkbox
                                    className='mb-20'
                                    label='Принимаю условия<br>
политики конфиденциальности и даю согласие на обработку персональных данных '
                                />
                                <Button
                                    className='home__subscribe-button mt-20'
                                    mail
                                >
                                    Подписаться
                                </Button>
                            </form>
                        </div>
                    </section>
                    <section className='home__ad home__ad--3 ip-0'>
                        <a
                            href='https://yudginstudio.com'
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            <img
                                src={ad3Image}
                                className='home__ad-image'
                                alt='home-ad-3'
                            />
                        </a>
                    </section>
                </main>
                <Footer />
                <ScrollUpToTopArrow
                    scrollActive={scrollActive}
                    handleScrollToTop={handleScrollToTop}
                />
                <div className='bottom_overlay-buttons'>
                    <SettingsButton />
                    <MapButton setMapOpen={setMapOpen} />
                </div>
                {isMapOpen && (
                    <YandexMap isMapOpen={isMapOpen} setMapOpen={setMapOpen} />
                )}
            </div>
        </>
    )
}

export default App
