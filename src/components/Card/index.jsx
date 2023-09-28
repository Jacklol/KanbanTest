import React, { useState } from 'react';
import cardImage from '../../assets/images/cards/1.png';
import ExternalLink from '../ExternalLink';
import { TypesIcon } from './../../types/TypesIcon/index';
import { Icon } from '../Icon';
import * as S from './styled';
import { HomeAddPopup } from '../home-add-popup';
export const Card = ({
  className,
  image,
  fullSize,
  title,
  addressTitle,
  address,
  outlined,
  link,
  blocked,
  ...props
}) => {
  const [showAdd, setShowAdd] = useState(false);
  const handleClick = ()=> {
    setShowAdd(true)
  }
  const px = (size) =>
    size < 0
      ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
      : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;
  return (
    <>
      {showAdd && (
      
        <HomeAddPopup showAdd={showAdd} setShowAdd={setShowAdd}>
        
          <p>Скоро открытие</p>
          <div    className={`card__popup`}>
          <Icon
            viewBox='0 0 21 28'
            width={px(21)}
            height={px(28)}
            type={TypesIcon.OPENLOCK}
          />
          <p className='card__time'>06:00 26.07.22 </p>
      
          </div>
   
        </HomeAddPopup>
      
      )}
      {link ? (
        <ExternalLink
          href={link}
          {...props}
          className={`card ${outlined ? 'card--outlined' : ''} ${
            className || ''
          } home-events-card`}
        >
          <img
            src={`${image ? image : cardImage}`}
            className={`card__image ${fullSize ? 'card__image--full' : ''}`}
            alt='card-pic'
          />
        </ExternalLink>
      ) : (
        <div
          {...props}
          className={`card ${outlined ? 'card--outlined' : ''} ${
            className || ''
          } home-events-card`}
          onClick={handleClick}
        >
          {title && <h2 className='card__title'>{title}</h2>}
          <S.StyledIconWrap>
            {blocked && (
              <S.StyledIcon
                viewBox='0 0 68 68'
                width={px(68)}
                height={px(68)}
                type={TypesIcon.BIGLOCK}
              />
            )}

            <img
              src={`${image ? image : cardImage}`}
              className={`card__image ${fullSize ? 'card__image--full' : ''}`}
              alt='card-pic'
            />
          </S.StyledIconWrap>
          {addressTitle && address && (
            <div className='card__address-wrapper'>
              {<p className='card__address-title'>{addressTitle}</p>}
              {<p className='card__address'>{address}</p>}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default Card;
