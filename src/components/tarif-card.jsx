import React from 'react';

import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';

export const TarifCard = ({
  price,
  time,
  endTime,
  typeTime,
  isSunActive,
  bgClassName,
  activeCard,
  priceColor,
}) => (
  <div
    style={{
      width: px(90),
      height: px(149),
      borderRadius: px(15),
      padding: `${px(7)} ${px(4)} ${px(10)} ${px(5)}`,
    }}
    className={`${bgClassName || 'bg-[#212B35]'} ${
      activeCard ? 'opacity-100' : 'opacity-30'
    } flex flex-col items-center`}
  >
    <div
      style={{
        gap: px(1.8),
        paddingBottom: px(4.11),
      }}
      className="flex items-center justify-center"
    >
      <Icon
        type={isSunActive ? TypesIcon.ACTIVESUN : TypesIcon.SUN}
        width={px(30.624)}
        height={px(29.889)}
        viewBox="0 0 30.624 29.889"
      />
      <Icon
        type={isSunActive ? TypesIcon.NIGHT : TypesIcon.ACTIVENIGHT}
        width={px(23.127)}
        height={px(24.893)}
        viewBox="0 0 23.127 24.893"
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
    >{`${time}-${endTime}`}</p>
    <p
      style={{
        fontSize: px(20),
        lineHeight: px(26),
      }}
      className="font-normal text-[#FFFFFF]"
    >
      {typeTime}
    </p>
    <p
      style={{
        fontSize: px(10),
        lineHeight: px(13),
      }}
      className="font-light text-[#FFFFFF] opacity-50"
    >
      стоимость от
    </p>
    <p
      style={{
        fontSize: px(20),
        lineHeight: px(26),
      }}
      className={`${priceColor ? `text-[${priceColor}]` : 'text-[#39CA1C]'} font-normal`}
    >
      {price}
    </p>
  </div>
);

export default TarifCard;
