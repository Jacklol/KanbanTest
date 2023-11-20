import React from "react"
import { MenuItem } from "./menu-item"
import { TypesIcon } from '../types/TypesIcon';
import { px } from '../constants/Px';


export const Menu = () => {

    const menuItems = [
        {},
        { icon: TypesIcon.SETTINGS, width:px(28.214), height:px(28.214),viewBox:'0 0 28.214 28.214',link:'/user-profile' },
        { icon: TypesIcon.STAR, width: px(27.5), height: px(26.233),viewBox: '0 0 27.5 26.233' },
        { icon: TypesIcon.PENSIL, title: "дневник", link: "", width: px(18.51),height: px(23.873),viewBox:'0 0 18.51 23.873' },
        { title: "зал<br>славы" },
        { title: "Новости" },
        {},
        { title: "Отчеты" },
        { icon: TypesIcon.BOOKING, width: px(51.919), height: px(61.411),viewBox: '0 0 51.919 61.411'},
        { icon: TypesIcon.SEVEN, width: px(24.5),height: px(31),viewBox: '0 0 24.5 31'},
        { icon: TypesIcon.LAMP, width: px(24.715),height: px(29.646),viewBox:'0 0 24.715 29.646' },
        { icon: TypesIcon.DOTSMORE, width: px(28),height: px(6),viewBox:'0 0 28 6'},
    ]
    return (
        <div className='menu'>
            <div className='menu__overflow-scroll'>
                <div className='menu__container'>
                    {menuItems.map((menuItem, key) => (
                        <MenuItem
                            key={key}
                            iconType={menuItem.icon}
                            iconWidth={menuItem.width}
                            iconHeight={menuItem.height}
                            iconViewBox={menuItem.viewBox}
                            title={menuItem.title}
                            link={menuItem.link}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Menu
