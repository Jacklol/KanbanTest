import React from "react"
import ad4Image from "../assets/images/ad-4.png"
import RoundedButton from "./rounded-button"
import CloseArrowSvg from "../assets/svgs/close-arrow"
import ExternalLink from "./ExternalLink"

export const HomeAddPopup = ({ setShowAdd, showAdd }) => {
    return (
        <div className='home-add-popup-container'>
            <div className='home-add-popup-container-overflow'>
                <div className='home-add-popup-content'>
                    <div
                        className='search-menu-item-preferences-close'
                        onClick={() => setShowAdd(!showAdd)}
                    >
                        <CloseArrowSvg />
                    </div>
                    <div className='home__ad home__ad--4'>
                        <ExternalLink href='https://https://yudginstudio.by'>
                            <img
                                src={ad4Image}
                                className='home__ad-image'
                                alt='home-ad-4'
                            />
                        </ExternalLink>
                    </div>
                    <div className='home-add-popup-content-desc'>
                        <p>
                            Выберите раздел с<br />
                            фильтрами или ищите
                            <br />
                            по названиям, региону, …
                        </p>
                        <div className='home-add-popup-search-btn-container'>
                            <div
                                className='home-add-popup-search-btn'
                                onClick={() => setShowAdd(!showAdd)}
                            >
                                <RoundedButton bgShadow>
                                    <svg
                                        xmlns='http://www.w3.org/2000/svg'
                                        width='22.357'
                                        height='22.357'
                                        viewBox='0 0 22.357 22.357'
                                    >
                                        <g
                                            id='Сгруппировать_3032'
                                            data-name='Сгруппировать 3032'
                                            transform='translate(-5.011 3.1)'
                                        >
                                            <g
                                                id='search-interface-symbol_2_'
                                                data-name='search-interface-symbol (2)'
                                                transform='translate(5.51 -2.6)'
                                            >
                                                <g id='_x34__4_'>
                                                    <g
                                                        id='Сгруппировать_36'
                                                        data-name='Сгруппировать 36'
                                                    >
                                                        <path
                                                            id='Контур_27'
                                                            data-name='Контур 27'
                                                            d='M21.161,20.2,15.647,14.77a8.722,8.722,0,0,0,2.331-5.927A8.916,8.916,0,0,0,8.992,0,8.915,8.915,0,0,0,.006,8.843a8.915,8.915,0,0,0,8.986,8.843,9.037,9.037,0,0,0,5.656-1.975l5.536,5.447a.7.7,0,0,0,.977,0A.673.673,0,0,0,21.161,20.2ZM8.992,16.325a7.543,7.543,0,0,1-7.6-7.482,7.543,7.543,0,0,1,7.6-7.482,7.543,7.543,0,0,1,7.6,7.482A7.543,7.543,0,0,1,8.992,16.325Z'
                                                            transform='translate(-0.006)'
                                                            fill='#0a84fe'
                                                        />
                                                        <path
                                                            id='Контур_27_-_Рамка'
                                                            data-name='Контур 27 - Рамка'
                                                            d='M20.672,21.858a1.189,1.189,0,0,1-.84-.343l-5.227-5.144a9.608,9.608,0,0,1-5.614,1.815A9.426,9.426,0,0,1-.494,8.843,9.426,9.426,0,0,1,8.992-.5a9.427,9.427,0,0,1,9.486,9.343,9.221,9.221,0,0,1-2.145,5.9l5.178,5.1a1.173,1.173,0,0,1,0,1.676A1.188,1.188,0,0,1,20.672,21.858Zm-5.99-6.814L20.534,20.8a.2.2,0,0,0,.276,0,.173.173,0,0,0,0-.25l-5.859-5.765.327-.356a8.24,8.24,0,0,0,2.2-5.588A8.426,8.426,0,0,0,8.992.5,8.425,8.425,0,0,0,.506,8.843a8.425,8.425,0,0,0,8.486,8.343,8.6,8.6,0,0,0,5.344-1.866Zm-5.69,1.782a8.053,8.053,0,0,1-8.1-7.982A8.053,8.053,0,0,1,8.992.861a8.053,8.053,0,0,1,8.1,7.982A8.053,8.053,0,0,1,8.992,16.825Zm0-14.965a7.051,7.051,0,0,0-7.1,6.982,7.051,7.051,0,0,0,7.1,6.982,7.051,7.051,0,0,0,7.1-6.982A7.051,7.051,0,0,0,8.992,1.861Z'
                                                            transform='translate(-0.006)'
                                                            fill='#0a84fe'
                                                        />
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </svg>
                                </RoundedButton>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
