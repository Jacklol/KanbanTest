import React from "react"

export const MenuItem = ({ icon, title, link }) => {
    return (
        <>
            {link ? (
                <a className='menu__item' href={link}>
                    <div className='menu__item-container'>
                        {icon && icon}
                        {title && (
                            <p dangerouslySetInnerHTML={{ __html: title }} />
                        )}
                    </div>
                </a>
            ) : (
                <div className='menu__item'>
                    <div className='menu__item-container'>
                        {icon && icon}
                        {title && (
                            <p dangerouslySetInnerHTML={{ __html: title }} />
                        )}
                    </div>
                </div>
            )}
        </>
    )
}

export default MenuItem
