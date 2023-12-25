import React from 'react';
import { px } from '../constants/Px';

export const LoyalCard = ({bgColor,bgImg,color,ownerName,cardNumber,cardType,percent}) => {


  return (
    <div
      className={`border-solid border-black border-[1px] flex flex-column justify-between bg-no-repeat bg-cover`}
      style={{
        width: px(135),
        height: px(100),
        borderRadius: px(10),
        padding: `${0} ${px(10)} ${px(5)} ${px(10)}`,
        color:color && color,
        background:bgColor && bgColor,
        backgroundImage: bgImg && `url(${bgImg})`

      }}
    >
      <p className='font-normal text-[#fa0202] self-end' style={{
        fontSize: px(15),
        lineHeight: px(20),
      }}>{percent}%</p>
      <div className='flex flex-row justify-between'>
        <div>
          <p
            className='font-light'
            style={{
              fontSize: px(8),
              lineHeight: px(10),
            }}
          >
            {ownerName}
          </p>
          <p
            className='font-light'
            style={{
              fontSize: px(8),
              lineHeight: px(10),
            }}
          >
            {cardNumber}
          </p>
        </div>
        <p
          className='font-light'
          style={{
            fontSize: px(8),
            lineHeight: px(10),
          }}
        >
          {cardType}
        </p>
      </div>
    </div>

  );
};

export default LoyalCard;