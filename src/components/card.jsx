import React from 'react';
import cardImage1 from '../assets/images/cards/1.png';

export const Card = ({
  className,
  image,
  fullSize,
  title,
  addressTitle,
  address,
  outlined,
  ...props
}) => {
  return (
    <div
      {...props}
      className={`card ${outlined ? 'card--outlined' : ''} ${
        className || ''
      } home-events-card`}
    >
      <h2 className="card__title">{title || 'Москоу кантри клаб'}</h2>
      <img
        src={image || cardImage1}
        className={`card__image ${fullSize ? 'card__image--full' : ''}`}
        alt="card-pic"
      />
      {addressTitle && address && (
        <div className="card__address-wrapper">
          {<p className="card__address-title">{addressTitle}</p>}
          {<p className="card__address">{address}</p>}
        </div>
      )}
    </div>
  );
};

export default Card;
