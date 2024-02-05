import React from 'react';

import bannerPlaceholder from '../assets/images/banner-placeholder.png';
import { px } from '../constants/Px';

export const LoyalCard = ({
  bgColor,
  color,
  data: { bgImg, cardNumber, ownerName, cardType, percent },
}) => {
  console.log(bgImg, cardNumber, ownerName, cardType, percent);
  return (
    <div
      className="flex-column flex justify-between border-[1px] border-solid border-black bg-cover bg-no-repeat"
      style={{
        width: px(135),
        height: px(100),
        borderRadius: px(10),
        padding: `${0} ${px(10)} ${px(5)} ${px(10)}`,
        color,
        background: bgColor,
        backgroundImage: bgImg ? `url(${bgImg})` : `url(${bannerPlaceholder})`,
      }}
    >
      <p
        className="self-end font-normal text-[#fa0202]"
        style={{
          fontSize: px(15),
          lineHeight: px(20),
        }}
      >
        {percent}%
      </p>
      <div className="flex flex-row justify-between">
        <div>
          <p
            className="font-light"
            style={{
              fontSize: px(8),
              lineHeight: px(10),
            }}
          >
            {ownerName}
          </p>
          <p
            className="font-light"
            style={{
              fontSize: px(8),
              lineHeight: px(10),
            }}
          >
            {cardNumber}
          </p>
        </div>
        <p
          className="font-light"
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
