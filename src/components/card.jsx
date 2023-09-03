import React from "react"

export const Card = ({
    className,
    image,
    fullSize,
    title,
    addressTitle,
    address,
    ...props
}) => {
    return (
        <div {...props} className={`card ${className || ""}`}>
            {title && <h2 className='card__title'>{title}</h2>}
            <img
                src={image}
                className={`card__image ${fullSize ? "card__image--full" : ""}`}
                alt='card-pic'
            />
            {addressTitle && address && (
                <div className='card__address-wrapper'>
                    {<p className='card__address-title'>{addressTitle}</p>}
                    {<p className='card__address'>{address}</p>}
                </div>
            )}
        </div>
    )
}

export default Card
