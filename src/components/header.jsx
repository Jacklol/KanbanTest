import React from "react"
import { Menu } from "./menu"
import Filters from "./filters"
import Search from "./search"
import { HomeAddPopup } from "./home-add-popup"
import DraggableModal from "./draggable-modal"
import { Link } from "react-router-dom"

export const Header = ({
    isAuth,
    menuToggleOpen,
    setMenuToggleOpen,
    showFilter,
    setShowFilter,
    showSearch,
    setShowSearch,
    toggleLockClass,
    showAdd,
    setShowAdd,
}) => {
    return (
        <header className='header'>
            <nav className='header__navbar navbar'>
                <ul className={`navbar__items ${menuToggleOpen && "center"}`}>
                    {!menuToggleOpen && (
                        <li className='navbar__item navbar-item'>
                            <div
                                className='navbar-item__link'
                                onClick={() => {
                                    setShowAdd(true)
                                    setShowSearch(true)
                                    toggleLockClass()
                                }}
                            >
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    viewBox='0 0 21.357 21.358'
                                    className='navbar-item__icon navbar-item__icon--search'
                                >
                                    <g
                                        id='Сгруппировать_40'
                                        data-name='Сгруппировать 40'
                                        transform='translate(-5.51 2.6)'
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
                                                        fill='#303030'
                                                    />
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </svg>
                            </div>
                        </li>
                    )}
                    {!isAuth && (
                        <p className='navbar__item-text'>бронируй и играй</p>
                    )}
                    {isAuth && !menuToggleOpen && (
                        <li className='navbar__item navbar-item'>
                            <Link className='navbar-item__link' to='/login'>
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    viewBox='0 0 25.213 30.251'
                                    className='navbar-item__icon navbar-item__icon--golf'
                                >
                                    <g
                                        id='golf'
                                        transform='translate(-0.001 -0.001)'
                                    >
                                        <path
                                            id='Контур_10'
                                            data-name='Контур 10'
                                            d='M194.682,461.3a.443.443,0,1,0,.356.435A.444.444,0,0,0,194.682,461.3Zm0,0'
                                            transform='translate(-182.68 -434.04)'
                                        />
                                        <path
                                            id='Контур_11'
                                            data-name='Контур 11'
                                            d='M214.386,439.7a.443.443,0,1,0-.443.443A.443.443,0,0,0,214.386,439.7Zm0,0'
                                            transform='translate(-200.884 -413.307)'
                                        />
                                        <path
                                            id='Контур_12'
                                            data-name='Контур 12'
                                            d='M221.834,466.573a.443.443,0,1,0-.443-.443A.444.444,0,0,0,221.834,466.573Zm0,0'
                                            transform='translate(-208.309 -438.171)'
                                        />
                                        <path
                                            id='Контур_13'
                                            data-name='Контур 13'
                                            d='M241.166,444.539a.443.443,0,1,0-.444-.443A.444.444,0,0,0,241.166,444.539Zm0,0'
                                            transform='translate(-226.498 -417.439)'
                                        />
                                        <path
                                            id='Контур_14'
                                            data-name='Контур 14'
                                            d='M233.719,417.661a.443.443,0,1,0-.443.443A.443.443,0,0,0,233.719,417.661Zm0,0'
                                            transform='translate(-219.074 -392.566)'
                                        />
                                        <path
                                            id='Контур_15'
                                            data-name='Контур 15'
                                            d='M22.616,22.513l-.648.156a.443.443,0,0,0,.208.862l.648-.156a1.219,1.219,0,0,1,1.429.763,1.185,1.185,0,0,1-.809,1.557l-2.328.616a1.773,1.773,0,0,1-1.983-.823l-.928-1.6a5.174,5.174,0,0,0,1.85.117.443.443,0,0,0-.1-.88,4.28,4.28,0,0,1-1.491-.087l-.868-.206L13.12,15.116l1.055-1.82a1.329,1.329,0,0,0,.62-.03h0a1.334,1.334,0,0,0,.775-.609L21.751,2a1.33,1.33,0,1,0-2.3-1.334L13.27,11.323a1.325,1.325,0,0,0,.138,1.529l-.8,1.381-.8-1.381a1.332,1.332,0,0,0,.138-1.529L5.764.663A1.33,1.33,0,1,0,3.463,2L9.644,12.657a1.327,1.327,0,0,0,1.4.639l1.055,1.82L7.621,22.832l-.868.206c-1.228.291-1.908.018-4.155-.525A2.1,2.1,0,0,0,.13,23.83a2.074,2.074,0,0,0,1.414,2.721c2.543.673,2.559.7,3,.7a2.663,2.663,0,0,0,2.3-1.323L12.608,16l5.759,9.932a2.663,2.663,0,0,0,2.3,1.323c.445,0,.461-.031,3-.7a2.074,2.074,0,0,0,1.414-2.72,2.105,2.105,0,0,0-2.469-1.318Zm-2.4-21.4a.443.443,0,1,1,.767.445l-5.063,8.732-.773-.435ZM14.037,11.767l.667-1.151.773.435L14.8,12.212a.443.443,0,1,1-.767-.445ZM9.293,10.285,4.23,1.553A.443.443,0,1,1,5,1.108l5.069,8.741Zm1.724,2.089a.443.443,0,0,1-.606-.161l-.673-1.161.773-.435.667,1.151a.444.444,0,0,1-.161.606ZM6.081,25.487A1.773,1.773,0,0,1,4.1,26.31l-2.328-.616a1.185,1.185,0,0,1-.809-1.557,1.219,1.219,0,0,1,1.429-.763c2.275.549,3.089.876,4.618.513Zm0,0'
                                            transform='translate(0 0)'
                                        />
                                        <path
                                            id='Контур_16'
                                            data-name='Контур 16'
                                            d='M149.335,371.421a.443.443,0,0,0,.307-.546,4.261,4.261,0,1,0,0,2.307.443.443,0,1,0-.854-.239,3.376,3.376,0,1,1,0-1.829.443.443,0,0,0,.547.307Zm0,0'
                                            transform='translate(-132.929 -346.037)'
                                        />
                                    </g>
                                </svg>
                            </Link>
                        </li>
                    )}
                    {isAuth && (
                        <li
                            className='navbar__item navbar-item'
                            onClick={() => setMenuToggleOpen(!menuToggleOpen)}
                        >
                            <div className='navbar-item__link'>
                                {!menuToggleOpen && (
                                    <svg
                                        xmlns='http://www.w3.org/2000/svg'
                                        viewBox='0 0 22 18'
                                        className='navbar-item__icon navbar-item__icon--burger'
                                    >
                                        <path
                                            id='Контур_554'
                                            data-name='Контур 554'
                                            d='M21.083,2H.917A.961.961,0,0,1,0,1,.961.961,0,0,1,.917,0H21.083A.961.961,0,0,1,22,1,.961.961,0,0,1,21.083,2Zm0,0'
                                            transform='translate(0 16)'
                                            fill='#303030'
                                        />
                                        <path
                                            id='Контур_555'
                                            data-name='Контур 555'
                                            d='M21.083,2H.917A.961.961,0,0,1,0,1,.961.961,0,0,1,.917,0H21.083A.961.961,0,0,1,22,1,.961.961,0,0,1,21.083,2Zm0,0'
                                            transform='translate(0 8)'
                                            fill='#303030'
                                        />
                                        <path
                                            id='Контур_556'
                                            data-name='Контур 556'
                                            d='M21.083,2H.917A.961.961,0,0,1,0,1,.961.961,0,0,1,.917,0H21.083A.961.961,0,0,1,22,1,.961.961,0,0,1,21.083,2Zm0,0'
                                            fill='#303030'
                                        />
                                    </svg>
                                )}
                                {menuToggleOpen && (
                                    <svg
                                        xmlns='http://www.w3.org/2000/svg'
                                        width='17'
                                        height='17'
                                        viewBox='0 0 17 17'
                                        className='navbar-item__icon--close'
                                    >
                                        <path
                                            id='Контур_531'
                                            data-name='Контур 531'
                                            d='M9.439,8.5l7.366-7.366A.664.664,0,1,0,15.866.2L8.5,7.562,1.133.2a.664.664,0,0,0-.939.939L7.561,8.5.194,15.867a.664.664,0,0,0,.939.939L8.5,9.44l7.366,7.366a.664.664,0,1,0,.939-.939Z'
                                            transform='translate(0 -0.001)'
                                            fill='#3f3f3f'
                                        />
                                    </svg>
                                )}
                            </div>
                        </li>
                    )}
                    {isAuth && !menuToggleOpen && (
                        <li className='navbar__item navbar-item'>
                            <Link
                                className='navbar-item__link notifications'
                                to='/login'
                            >
                                <span>15</span>
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    viewBox='0 0 19.901 22.643'
                                    className='navbar-item__icon navbar-item__icon--bell'
                                >
                                    <g
                                        id='notification'
                                        transform='translate(-10)'
                                    >
                                        <path
                                            id='Контур_5'
                                            data-name='Контур 5'
                                            d='M47.8,11.625V9.508a6.867,6.867,0,0,0-4.865-6.56V1.99a1.99,1.99,0,0,0-3.98,0v.958a6.867,6.867,0,0,0-4.865,6.56v2.117a10.416,10.416,0,0,1-2.911,7.242.663.663,0,0,0,.479,1.123H37.7a3.317,3.317,0,0,0,6.5,0h6.037a.663.663,0,0,0,.479-1.123A10.416,10.416,0,0,1,47.8,11.625ZM40.286,1.99a.663.663,0,0,1,1.327,0v.7c-.218-.021-.44-.032-.663-.032s-.445.011-.663.032Zm.663,19.326a1.993,1.993,0,0,1-1.876-1.327h3.752a1.993,1.993,0,0,1-1.876,1.327Zm-7.857-2.653a11.729,11.729,0,0,0,2.329-7.038V9.508a5.528,5.528,0,0,1,11.056,0v2.117a11.729,11.729,0,0,0,2.329,7.038Z'
                                            transform='translate(-20.999)'
                                        />
                                    </g>
                                </svg>
                            </Link>
                        </li>
                    )}
                    {!menuToggleOpen && (
                        <li className='navbar__item navbar-item'>
                            <Link className='navbar-item__link' to='/login'>
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    viewBox='0 0 40 40'
                                    className='navbar-item__icon navbar-item__icon--profile'
                                >
                                    <g
                                        id='Эллипс_3'
                                        data-name='Эллипс 3'
                                        fill='#fff'
                                        stroke='rgba(0,0,0,0.3)'
                                        strokeWidth='1'
                                        opacity='0.5'
                                    >
                                        <circle
                                            cx='20'
                                            cy='20'
                                            r='20'
                                            stroke='none'
                                        />
                                        <circle
                                            cx='20'
                                            cy='20'
                                            r='19.5'
                                            fill='none'
                                        />
                                    </g>
                                    <g
                                        id='user_2_'
                                        data-name='user (2)'
                                        transform='translate(9 9)'
                                    >
                                        <g
                                            id='Сгруппировать_41'
                                            data-name='Сгруппировать 41'
                                        >
                                            <path
                                                id='Контур_36'
                                                data-name='Контур 36'
                                                d='M18.49,14a10.79,10.79,0,0,0-4.116-2.582,6.262,6.262,0,1,0-7.086,0A10.848,10.848,0,0,0,0,21.663H1.692a9.139,9.139,0,0,1,18.278,0h1.692A10.761,10.761,0,0,0,18.49,14Zm-7.659-3.172A4.569,4.569,0,1,1,15.4,6.262,4.575,4.575,0,0,1,10.831,10.831Z'
                                                transform='translate(0)'
                                            />
                                        </g>
                                    </g>
                                </svg>
                            </Link>
                        </li>
                    )}
                </ul>
            </nav>
            {menuToggleOpen && <Menu />}
            {showAdd && (
                <HomeAddPopup showAdd={showAdd} setShowAdd={setShowAdd} />
            )}
            <DraggableModal
                show={showSearch}
                onClose={() => {
                    setShowSearch(false)
                    toggleLockClass()
                }}
            >
                <Search
                    setShowSearch={setShowSearch}
                    toggleLockClass={toggleLockClass}
                />
            </DraggableModal>
            {showFilter && <Filters />}
        </header>
    )
}

export default Header
