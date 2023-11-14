import React from 'react';
import { px } from '../constants/Px';

export const StyledButton = ({ className, onClick, children,textColor, bgColor, disabled,fontSize, ...props }) => {
  return (
    <button
      {...props}
      style={{
        height: px(60),

        width: '100%',
        padding: `0 ${px(17)}`,
        fontSize: px(fontSize || 20),
        lineHeight: px(26),
      }}
      className={`${bgColor ||'bg-[#FD0303]'} ${ textColor || 'text-[white]'}   focus:outline-none focus:shadow-outline ${className || ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default StyledButton;
