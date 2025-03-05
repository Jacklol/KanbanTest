import ad1Image from '@assets/images/ads/0.png';
import { px } from '@constants/Px';
import React from 'react';
import { Link } from 'react-router-dom';

export const Banner = ({ noZIndex, style }) => (
  <div
    className={`relative ${noZIndex ? '' : 'z-30 '}bg-[#e8f2ff]`}
    style={{
      height: px(85),
      padding: `${px(10)} ${px(15)}`,
      ...style,
    }}
  >
    <Link to="/" className="pointer-events-none" target="_blank">
      <img src={ad1Image} alt="home-ad-1" />
    </Link>
  </div>
);

export default Banner;
