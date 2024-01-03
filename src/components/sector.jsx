import React from 'react';

import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';

export const Sector = ({
  iconType,
  viewBox,
  iconHeight,
  iconWidth,
  sectorNumber,
  price,
  ...properties
}) => (
  <div
    style={{
      width: px(90),
      height: px(90),
      borderRadius: px(10),
    }}
    className="bg-[#212B35]"
  >
    <div
      style={{
        height: px(35),
        padding: `${px(0)} ${px(15)} ${px(0)} ${px(5)}`,
      }}
      className="flex justify-between "
    >
      <div className="flex  items-end">
        <Icon
          type={TypesIcon.LOGHOUSE}
          width={px(34.013)}
          height={px(26.71)}
          viewBox="0 0 34.013 26.71"
        />
      </div>

      <div
        style={{
          fontSize: px(32),
          lineHeight: px(43),
          paddingTop: px(2),
        }}
        className=" text-[#FFFFFF] opacity-50"
      >
        5
      </div>
    </div>
    <p
      style={{
        fontSize: px(15),
        lineHeight: px(20),
      }}
      className="text-center font-normal text-[#FFFFFF] opacity-50"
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
