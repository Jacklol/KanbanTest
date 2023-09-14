import React, { useEffect, useRef } from "react"
import { TelegramSvg } from "../assets/svgs/telegram"
import { VkontakteSvg } from "../assets/svgs/vkontakte"
import YoutubeSvg from "../assets/svgs/youtube"
import FooterDropdown from "./footer-dropdown"
import { FooterProtection } from "../assets/svgs/footer-protection"
import { JCB } from "../assets/svgs/jcb"
import Visa from "../assets/svgs/visa"
import Mastercard from "../assets/svgs/mastercard"
import { Paypal } from "../assets/svgs/paypal"
import Mir from "../assets/svgs/mir"

export const Footer = () => {
    const projectXOptions = [
        { value: "option1", label: "Option 1", link: "link" },
        { value: "option2", label: "Option 2", link: "link" },
        { value: "option3", label: "Option 3", link: "link" },
    ]
    const advertOptions = [
        {
            value: "Скачать MEDIA KIT",
            label: "Скачать MEDIA KIT",
            link: "link",
        },
        {
            value: "Разместить рекламу",
            label: "Разместить рекламу",
            link: "link",
        },
    ]
    const paymentMethodsRef = useRef(null)
    const handleScrollFooterPayments = (event) => {
        const delta = event.deltaY || event.detail || event.wheelDelta
        if (delta !== 0) {
            const currentScrollLeft = paymentMethodsRef.current.scrollLeft
            paymentMethodsRef.current.scrollLeft = currentScrollLeft + delta
        }
    }
    useEffect(() => {
        const element = paymentMethodsRef.current
        element.addEventListener("wheel", handleScrollFooterPayments)

        return () => {
            element.removeEventListener("wheel", handleScrollFooterPayments)
        }
    }, [])
    return (
        <footer>
            <div className='footer__content'>
                <div className='footer__follow-us'>
                    <h2>Подпишитесь на нас</h2>
                    <div className='footer__follow-us-links'>
                        <a href='https:/t.me' target='_blank' rel='noreferrer'>
                            <TelegramSvg />
                        </a>
                        <a href='https:/t.me' target='_blank' rel='noreferrer'>
                            <VkontakteSvg />
                        </a>
                        <a href='https:/t.me' target='_blank' rel='noreferrer'>
                            <YoutubeSvg />
                        </a>
                    </div>
                </div>
                <div className='footer__dropdowns'>
                    <FooterDropdown
                        label='Проект X'
                        options={projectXOptions}
                    />
                    <FooterDropdown label='Реклама' options={advertOptions} />
                    <FooterDropdown
                        label='Чат. Обращения'
                        options={projectXOptions}
                    />
                </div>
                <div className='footer__payment-methods'>
                    <div className='footer__payment-methods-protection'>
                        <FooterProtection />
                        <p>Безопасные покупки</p>
                    </div>
                    <div
                        className='footer__payment-methods-images'
                        ref={paymentMethodsRef}
                    >
                        <div className='footer__payment-methods-images-img jcb'>
                            <JCB />
                        </div>
                        <div className='footer__payment-methods-images-img visa'>
                            <Visa />
                        </div>
                        <div className='footer__payment-methods-images-img mastercard'>
                            <Mastercard />
                        </div>
                        <div className='footer__payment-methods-images-img mir'>
                            <Mir />
                        </div>
                        <div className='footer__payment-methods-images-img paypal'>
                            <Paypal />
                        </div>
                    </div>
                </div>
                <div className='footer__copyright'>
                    <p>
                        <span>©2021 Бронируй и Играй.com</span>
                        <span>- P.I.V.A It573838756</span>
                        <span>Информационное агентство,</span>
                        <span>© Все права защищены</span>
                    </p>
                </div>
                <div className='footer__bottom-links'>
                    <a href='/'>Privacy</a>
                    <a href='/'>Cookies</a>
                    <a className='white' href='/'>
                        Правила и Условия
                    </a>
                    <a href='/'>RSS Новости</a>
                    <a href='/'>of Use</a>
                    <a href='/'>Rss Продукты</a>
                </div>
            </div>
        </footer>
    )
}

export default Footer
