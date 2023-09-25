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
import sliderImage2 from "./assets/images/slider/2.png"
import sliderImage3 from "./assets/images/slider/2.png"
import sliderImage4 from "./assets/images/slider/1.png"
import sliderImage5 from "./assets/images/slider/2.png"
import boomImage from "./assets/images/boom.png"
import cocktailImage from "./assets/images/cocktail.png"
import icecreamImage from "./assets/images/icecream.png"
import ad1Image from "./assets/images/ad-1.png"
import ad2Image from "./assets/images/ad-2.png"
import ad3Image from "./assets/images/ad-3.png"
import ad5Image from "./assets/images/ad-5.png"
import { ScrollUpToTopArrow } from "./components/scroll-up-to-top"
import { MapButton } from "./components/map-btn"
import SettingsButton from "./components/settings-button"
import { YandexMap } from "./components/yandex-map"
import { EventsCards } from "./components/events-cards"
import ExternalLink from "./components/ExternalLink"
import DraggableModal from "./components/draggable-modal"

export const App = () => {
    const [showAdPopup, setShowAdPopup] = useState(false)
    useEffect(() => {
        if (window.location.hash === "#ad") {
            toggleLockClass()
            setShowAdPopup(true)
        }
    }, [])
    const [isLocked, setIsLocked] = useState(false)
    const [showAdd, setShowAdd] = useState(false)
    const [isChecked, setIsChecked] = useState(false)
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
    const [scrollActiveBottom, setScrollActiveBottom] = useState(false)
    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = document.documentElement.scrollTop
            setScrollActive(scrollTop >= 369)
            const scrollableHeight =
                document.documentElement.scrollHeight - window.innerHeight
            setScrollActiveBottom(window.scrollY >= scrollableHeight - 800)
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
    const px = (size) => `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`
    const [showFilter, setShowFilter] = useState(false)
    const [showSearch, setShowSearch] = useState(false)
    const [subscription, setSubscription] = useState("")
    const [subscriptionResponse, setSubscriptionResponse] = useState("")
    const [error, setError] = useState("")
    const [showAllEventsCards, setShowAllEventsCards] = useState(false)
    useEffect(() => {
        if (subscription.trim() === "") {
            setIsChecked(false)
        }
    }, [subscription])
    const handleSubmit = (e) => {
        setSubscriptionResponse("")
        e.preventDefault()

        const requestObject = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email: subscription }),
        }

        fetch(`${process.env.REACT_APP_API_URL}/subscription`, requestObject)
            .then((response) => {
                if (response.status === 409) {
                    setError("Email уже существует")
                } else if (response.status === 421) {
                    setError(
                        "Временные неполадки в системе. Повторите попытку позже"
                    )
                } else if (response.status === 400) {
                    setError("Введен некорректный адрес электронной почты")
                } else if (response.status === 201) {
                    setSubscriptionResponse("Ваша подписка успешно создана")
                } else {
                    setError("Произошла ошибка: " + response.statusText)
                }
                return response.json()
            })
            .catch((error) => {
                setSubscriptionResponse(
                    "При отправке формы произошла ошибка: " + error.message
                )
            })
    }
    return (
        <>
            {/* <FavoriteButton /> */}
            <div className='global-container'>
                {!menuToggleOpen && (
                    <section className='home__ad home__ad--1'>
                        <div className='container'>
                            <ExternalLink href='https://yudginstudio.by'>
                                <img
                                    src={ad1Image}
                                    className='home__ad-image'
                                    alt='home-ad-1'
                                />
                            </ExternalLink>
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
                            { type: "image", src: sliderImage1 },
                            { type: "image", src: sliderImage2 },
                            { type: "image", src: sliderImage3 },
                            { type: "image", src: sliderImage4 },
                            {
                                type: "youtube",
                                src: "/video-example.mp4",
                            },
                            { type: "image", src: sliderImage5 },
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
                                adLink='https://yudginstudio.by/'
                            />
                            <div className='row mb-10'>
                                <div className='col'>
                                    <ImageBlock
                                        src={icecreamImage}
                                        adLink='https://yudginstudio.by/'
                                    />
                                </div>
                                <div className='col'>
                                    <ImageBlock
                                        video
                                        videoId='4YxkN_e3MjA'
                                        src={cocktailImage}
                                        adLink='https://yudginstudio.by/'
                                    />
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className='bg-green pt-10 pb-20'>
                        <div className='container'>
                            <h2 className='h1 mb-25'>Заголовок</h2>
                            <div
                                className={`row events-cards-container ${
                                    showAllEventsCards && "show-all"
                                }`}
                            >
                                <EventsCards
                                    setShowAllEventsCards={
                                        setShowAllEventsCards
                                    }
                                    showAllEventsCards={showAllEventsCards}
                                />
                            </div>
                            {!showAllEventsCards && (
                                <Button
                                    className='home__show-all-button mt-20'
                                    onClick={() => setShowAllEventsCards(true)}
                                >
                                    Показать все
                                </Button>
                            )}
                        </div>
                    </section>
                    <section className='home__ad home__ad--2'>
                        <div className='container'>
                            <ExternalLink href='https://https://yudginstudio.by'>
                                <img
                                    src={ad2Image}
                                    className='home__ad-image'
                                    alt='home-ad-2'
                                />
                            </ExternalLink>
                        </div>
                    </section>
                    <section className='bg-green pt-15 pb-20'>
                        <div className='container'>
                            <p className='text-center mb-10'>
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
                            <form onSubmit={handleSubmit}>
                                <Input
                                    className='mt-10 mb-25'
                                    placeholder='E-mail'
                                    onChange={(e) =>
                                        setSubscription(e.target.value)
                                    }
                                    value={subscription}
                                />
                                {error && (
                                    <p
                                        className='form-response-output text-error'
                                        style={{ marginTop: px(-11) }}
                                    >
                                        {error}
                                    </p>
                                )}
                                <Checkbox
                                    onChange={(e) =>
                                        setIsChecked(e.target.checked)
                                    }
                                    checked={isChecked}
                                    className='mb-20'
                                    label='Принимаю условия<br>политики конфиденциальности и<br>даю согласие на обработку<br>персональных данных'
                                />
                                <Button
                                    className='home__subscribe-button mt-20'
                                    type='submit'
                                    disabled={!isChecked}
                                    mail
                                >
                                    Подписаться
                                </Button>
                                {subscriptionResponse && (
                                    <p className='form-response-output'>
                                        {subscriptionResponse}
                                    </p>
                                )}
                            </form>
                        </div>
                    </section>
                    <section className='home__ad home__ad--3 ip-0'>
                        <ExternalLink href='https://https://yudginstudio.by'>
                            <img
                                src={ad3Image}
                                className='home__ad-image'
                                alt='home-ad-3'
                            />
                        </ExternalLink>
                    </section>
                </main>
                <Footer />
                <ScrollUpToTopArrow
                    scrollActive={scrollActiveBottom}
                    handleScrollToTop={handleScrollToTop}
                />
                <div
                    className={`bottom_overlay-buttons ${
                        scrollActive ? "scroll-active" : "scroll-no-active"
                    }`}
                >
                    <SettingsButton
                        setShowAdd={setShowAdd}
                        setShowSearch={setShowSearch}
                        toggleLockClass={toggleLockClass}
                    />
                    <MapButton setMapOpen={setMapOpen} />
                </div>
                {isMapOpen && (
                    <YandexMap isMapOpen={isMapOpen} setMapOpen={setMapOpen} />
                )}
                {showAdPopup && (
                    <DraggableModal
                        setShowAdPopup={setShowAdPopup}
                        toggleLockClass={toggleLockClass}
                    >
                        <div className='home__ad-container-overflow'>
                            <div className='home__ad home__ad--5'>
                                <div className='container'>
                                    <ExternalLink href='https://yudginstudio.by'>
                                        <img
                                            src={ad5Image}
                                            className='home__ad-image'
                                            alt='home-ad-1'
                                        />
                                    </ExternalLink>
                                </div>
                            </div>
                        </div>
                    </DraggableModal>
                )}
            </div>
        </>
    )
}

export default App
