import React from 'react';
import { px } from '../constants/Px';

export const FaceIdDot = ({ error,confrirm,  code,index }) => {

  const dotsColor = () => {
    if (error || confrirm) {
      return error? 'bg-[#FF0000]': 'bg-[#00FF11]' 
    } else {

     if (code?.length === 4) {
        return 'bg-[#030303] opacity-30';
      }
      if (code?.length > index) {
        return 'bg-[#030303]';
      }
    }
  };
  return (
    <div
      className={` ${dotsColor()} ${
        code?.length !== 4 && 'border-[1px] border-solid border-[#030303] opacity-30'
      }`}
      style={{
        width: `${px(12.5)}`,
        height: `${px(12.5)}`,
        borderRadius: `${px(12.5)}`,
      }}
    ></div>
  )
};

export default FaceIdDot;