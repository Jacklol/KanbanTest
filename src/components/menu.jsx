import React from "react"
import { MenuItem } from "./menu-item"
import SettingsSvg from "../assets/svgs/settings"
import { StartSvg } from "../assets/svgs/star"
import { PencilSvg } from "../assets/svgs/pencil"
import { BookingSvg } from "../assets/svgs/booking"
import { SevenSvg } from "../assets/svgs/seven"
import LampSvg from "../assets/svgs/lamp"
import { DotsMore } from "../assets/svgs/dots-more"

export const Menu = () => {
    const menuItems = [
        {},
        { icon: <SettingsSvg /> },
        { icon: <StartSvg /> },
        { icon: <PencilSvg />, title: "дневник", link: "" },
        { title: "зал<br>славы" },
        { title: "Новости" },
        {},
        { title: "Отчеты" },
        { icon: <BookingSvg /> },
        { icon: <SevenSvg /> },
        { icon: <LampSvg /> },
        { icon: <DotsMore /> },
    ]
    return (
        <div className='menu'>
            <div className='menu__overflow-scroll'>
                <div className='menu__container'>
                    {menuItems.map((menuItem, key) => (
                        <MenuItem
                            key={key}
                            icon={menuItem.icon}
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
