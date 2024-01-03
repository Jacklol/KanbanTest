import React from 'react';

import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import { colors } from '../constants/Colors';
import { store } from '@store';

export const Sector = ({
  iconType,
  viewBox,
  iconHeight,
  iconWidth,
  sectorNumber,
  price,
  active,
  onClick,
  ...properties
}) => (
  <div
    style={{
      width: px(90),
      height: px(90),
      borderRadius: px(10),
      border: active && `${px(1)} solid #0A84FE`,
    }}
    className={`${active ? 'bg-[#FFFFFF]' : 'bg-[#212B35]'}`}
  >
    <div
      style={{
        height: px(35),
        padding: `${px(0)} ${px(15)} ${px(0)} ${px(5)}`,
      }}
      className="flex justify-between "
      onClick={onClick}
      onKeyDown={onClick}
    >
      <div className="flex  items-end">
        <Icon
          type={iconType}
          width={iconWidth}
          height={iconHeight}
          viewBox={viewBox}
          fill={`${active ? '#000000' : '#FFFFFF'}`}
          store={`${active ? '#000000' : '#FFFFFF'}`}
        />
      </div>

      <p
        style={{
          fontSize: px(32),
          lineHeight: px(43),
          paddingTop: px(2),
        }}
        className={`${active ? 'text-[#000000]' : 'text-[#FFFFFF]'} font-normal opacity-50`}
      >
        5
      </p>
    </div>
    <p
      style={{
        fontSize: px(15),
        lineHeight: px(20),
      }}
      className={`${
        active ? 'text-[#000000]' : 'text-[#FFFFFF]'
      } text-center font-normal opacity-50`}
    >
      сектор
    </p>
    <p
      style={{
        fontSize: px(20),
        lineHeight: px(26),
      }}
      className="text-center font-normal text-[#0A84FE]"
    >
      {price}
    </p>
  </div>
);

export default Sector;
