import React from 'react';

import { px } from '../constants/Px';

export const LoyalCard = ({
  bgColor,
  color,
  personal,
  data: {
    openUntill,
    bgImg,
    ownerName,
    cardType,
    percent,
    ownerSurname,
    logo: { logoSrc, showLogo },
  },
}) => (
  <div
    className="flex-column relative flex justify-between bg-cover bg-no-repeat"
    style={{
      width: px(135),
      height: px(100),
      borderRadius: px(10),
      padding: `${0} ${px(10)} ${px(5)} ${px(10)}`,
      color,
      background: bgColor,
      backgroundImage: bgImg && `url(${import.meta.env.VITE_REACT_APP_STATIC_URL}${bgImg})`,
      border: bgImg ? '' : '1px solid black',
    }}
  >
    {showLogo && logoSrc && (
      <div className="absolute left-0 top-0 z-[2] flex h-full w-full items-center justify-center overflow-hidden">
        <div
          style={{
            width: px(40),
            height: px(40),
            boxShadow: '0 4px 6px 0 #00000029',
            borderRadius: px(10),
            overflow: 'hidden',
          }}
        >
          <img
            className="h-full w-full object-cover"
            src={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${logoSrc}`}
            alt="avatarImage"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    )}
    <p
      className="self-end font-normal text-[#fa0202]"
      style={{
        fontSize: px(15),
        lineHeight: px(20),
      }}
    >
      {percent || 0}%
    </p>
    <div style={{ display: 'grid', gridTemplateRows: 'max-content max-content', gap: px(7) }}>
      <p
        className="... truncate font-light"
        style={{
          textTransform: 'uppercase',
          fontSize: px(8),
          lineHeight: px(8),
          color: bgImg ? '#fff' : '#000',
          width: px(85),
        }}
      >
        {ownerName} {ownerSurname}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) max-content' }}>
        <p
          className="font-light"
          style={{
            fontSize: px(8),
            lineHeight: px(8),
            color: bgImg ? '#fff' : '#000',
          }}
        >
          {personal ? openUntill : '00/00'}
        </p>
        <p
          className="shrink-0 self-end font-light"
          style={{
            fontSize: px(8),
            lineHeight: px(8),
            color: bgImg ? '#fff' : '#000',
          }}
        >
          {cardType}
        </p>
      </div>
    </div>
  </div>
);

export default LoyalCard;
