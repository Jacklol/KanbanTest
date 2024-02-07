import React from 'react';

import { px } from '../constants/Px';

export const CardInformation = ({ data, onChange, cardHolder }) => (
  <div className="w-full">
    {data?.map(el => (
      <div
        style={{
          paddingTop: px(25),
          paddingBottom: px(25),
        }}
        key={cardHolder ? el?.id : el?.drumId}
        className="flex items-center justify-between border-b-[1px] border-solid border-black border-opacity-30 "
      >
        <p
          style={{
            fontSize: px(el?.title?.fontSize === 15 ? 15 : 20),
            lineHeight: px(el?.title?.fontSize === 15 ? 20 : 26),
          }}
          className="font-normal"
        >
          {el?.title?.label}
        </p>
        {cardHolder ? (
          <div>
            <p
              className="font-normal"
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                color: el?.color,
              }}
            >
              {el?.value}
            </p>
          </div>
        ) : (
          <div
            onClick={() => onChange && onChange(el?.drumId)}
            onKeyDown={() => onChange && onChange(el?.drumId)}
          >
            <p
              className="font-normal"
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                color: el?.color,
              }}
            >
              {el?.value}
            </p>
          </div>
        )}
      </div>
    ))}
  </div>
);

export default CardInformation;
