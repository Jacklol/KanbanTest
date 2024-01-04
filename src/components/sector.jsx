import React from 'react';

import { px } from '../constants/Px';
import { Icon } from './Icon';

export const Sector = ({ type, sectorNumber, price, active, onClick, ...properties }) => {
  const arrayTypes = [
    {
      id: 0,
      type: 'FREEZONE',
      viewBox: '0 0 41 41.519',
      width: px(41),
      height: px(41.519),
    },
    {
      id: 1,
      type: 'SECTOR',
      viewBox: '0 0 30.305 28.63',
      width: px(30.305),
      height: px(28.63),
    },
    {
      id: 2,
      type: 'BUILDING',
      viewBox: '0 0 34.013 26.71',
      width: px(34.013),
      height: px(26.71),
    },
    {
      id: 3,
      type: 'LOGHOUSE',
      viewBox: '0 0 26.596 29.892',
      width: px(26.596),
      height: px(29.892),
    },
  ];

  const typeData = arrayTypes?.find(item => item?.type === type);
  return (
    <div
      style={{
        width: px(90),
        height: px(90),
        borderRadius: px(10),
        border: active && `${px(1)} solid #0A84FE`,
      }}
      className={`${active ? 'bg-[#FFFFFF]' : 'bg-[#212B35]'}`}
    >
      {type === 'FREEZONE' ? (
        <div
          style={{
            paddingTop: px(10),
            paddingBottom: px(4),
          }}
          className="flex items-center justify-center"
        >
          <Icon
            type={typeData?.type}
            viewBox={typeData?.viewBox}
            width={typeData?.width}
            height={typeData?.height}
            fill={`${active ? '#000000' : '#FFFFFF'}`}
            stroke={`${active ? '#000000' : '#FFFFFF'}`}
          />
        </div>
      ) : (
        <>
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
                type={typeData?.type}
                viewBox={typeData?.viewBox}
                width={typeData?.width}
                height={typeData?.height}
                fill={`${active ? '#000000' : '#FFFFFF'}`}
                stroke={`${active ? '#000000' : '#FFFFFF'}`}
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
          </div>{' '}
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
        </>
      )}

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
};

export default Sector;
