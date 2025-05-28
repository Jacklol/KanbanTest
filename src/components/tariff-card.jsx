import sunImage from '@assets/images/tariffCard/sun.png';
import React from 'react';

import activeNightImage from '../assets/images/tariffCard/active-night.png';
import activeSunImage from '../assets/images/tariffCard/active-sun.png';
import nightImage from '../assets/images/tariffCard/night.png';
import { px } from '../constants/Px';

export const TariffCard = ({
  price,
  showPrice = true,
  showTime = true,
  startTime,
  endTime,
  typeTime,
  bgClassName,
  priceColor,
  disabled,
  promotion,
  discount,
  priceDiscountAction,
  checked = false,
  handler = () => {},
  borderColor = 'none',
  showCostCaption = true,
}) => (
  <button
    type="button"
    onClick={() => {
      handler();
    }}
    style={{
      width: px(90),
      height: px(149),
      borderRadius: px(15),
      padding: `${px(7)} ${px(4)} ${px(10)} ${px(5)}`,
      border: borderColor ? `1px solid ${borderColor}` : 'none',
    }}
    className={`${bgClassName || 'bg-[#212B35]'} flex flex-col items-center ${
      disabled ? 'opacity-30' : ''
    }`}
  >
    <div
      style={{
        gap: px(1.8),
        paddingBottom: px(4.11),
      }}
      className="flex items-center justify-center"
    >
      <img
        src={typeTime === 'НОЧЬ' ? sunImage : activeSunImage}
        alt=""
        style={{ width: px(30.624), height: px(29.889) }}
      />
      <img
        src={typeTime === 'ДЕНЬ' ? nightImage : activeNightImage}
        alt=""
        style={{ width: px(23.127), height: px(24.893) }}
      />
    </div>
    <p
      style={{
        fontSize: px(10),
        lineHeight: px(13),
      }}
      className="font-light text-[#FFFFFF] opacity-50"
    >
      БРОНЬ
    </p>
    <p
      style={{
        fontSize: px(15),
        lineHeight: px(20),
      }}
      className="font-light text-[#FFFFFF] opacity-50"
    >
      {showTime === true ? `${startTime || '00'}-${endTime || '00'}` : '-'}
    </p>
    <p
      style={{
        fontSize: px(20),
        lineHeight: px(26),
      }}
      className="font-normal text-[#FFFFFF]"
    >
      {typeTime?.toUpperCase()}
    </p>

    <div>
      {showCostCaption ? (
        <p
          style={{
            fontSize: px(10),
            lineHeight: px(13),
          }}
          className="font-light text-[#FFFFFF] opacity-50"
        >
          стоимость от
        </p>
      ) : null}

      {priceDiscountAction === 'discount' && (
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
          className={`${
            priceColor
              ? `text-[${priceColor}]`
              : discount === null
                ? 'text-[#39CA1C]'
                : 'text-[#FF0A0A]'
          } font-normal`}
        >
          {discount === null ? price ?? 0 : Math.ceil(discount)}
        </p>
      )}
      {priceDiscountAction === 'action' && (
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
          className={`${
            priceColor
              ? `text-[${priceColor}]`
              : promotion === null
                ? 'text-[#39CA1C]'
                : 'text-[#FF0A0A]'
          } font-normal`}
        >
          {promotion === null ? price ?? 0 : Math.ceil(promotion)}
        </p>
      )}
      {priceDiscountAction === 'price' && (
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            color: priceColor ?? '#39CA1C',
          }}
          className="font-normal"
        >
          {price || '0000'}
        </p>
      )}
      {!priceDiscountAction && (
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            color: priceColor ?? '#39CA1C',
          }}
          className="font-normal"
        >
          {showPrice ? price || '0000' : ''}
        </p>
      )}
    </div>
  </button>
);

export default TariffCard;
