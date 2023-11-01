import React from 'react';
import { px } from '../constants/Px';

export const FaceIdDot = ({ error, code,index, isChangeCode }) => {

  const dotsColor = () => {
    if (error) {
      return 'bg-[#FF0000]';
    } else {

     if (!isChangeCode&&code?.length === 4) {
        return 'bg-[#00FF11]';
      }
      if (code?.length > index) {
        return 'bg-[#030303]';
      }
    }
  };
  return (
    <div
      className={` ${dotsColor()} ${
        code?.length !== 4 && 'border-[1px] border-solid border-[#030303]'
      } ${!isChangeCode&&code?.length === 4 ? 'opacity-1' : 'opacity-30'}`}
      style={{
        width: `${px(12.5)}`,
        height: `${px(12.5)}`,
        borderRadius: `${px(12.5)}`,
      }}
    ></div>
  );
};

export default FaceIdDot;