import React from "react"
import { MenuItem } from "./menu-item"
import { menuComponentMenuItems } from '../constants/Component';


export const Menu = () => {


    return (
        <div className='menu'>
            <div className='menu__overflow-scroll'>
                <div className='menu__container'>
                    {menuComponentMenuItems.map((menuItem, key) => (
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
