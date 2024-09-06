import React, { useState } from 'react';

import { px } from '../constants/Px/index';

export const Button = ({
  className,
  style,
  onClick,
  children,
  disabled,
  color,
  bgColor,
  fontSize,
  lineHeight,
  fontWeight,
  height,
  bgOpacityDisabled,
  marginTop,
  marginBottom,
  borderRadius,
  onClickAnimationDisabled = false,
  ...props
}) => {
  const [isPressedIn, setIsPressIn] = useState(false);

  const handlePointerIn = () => {
    if (!disabled && !onClickAnimationDisabled) {
      setIsPressIn(true);
    }
  };

  const handlePointerOut = () => {
    if (!onClickAnimationDisabled) {
      setIsPressIn(false);
    }
  };

  return (
    <button
      type="button"
      {...props}
      className={`button ${className || ''}  
      ${bgColor ? `active:bg-[${bgColor}]` : 'active:bg-[#0873de]'}
      
       ${bgColor ? `hover:bg-[${bgColor}]` : 'hover:bg-[#087bef]'}
      

       ${fontWeight ? `font-[${fontWeight}]` : 'font-normal'}
      
       `}
      style={{
        fontSize: px(fontSize || 20),
        lineHeight: px(lineHeight || 26),
        height: px(height || 50),
        marginTop: px(marginTop),
        marginBottom: px(marginBottom),
        borderRadius: borderRadius === undefined ? px(25) : px(borderRadius),
        color: color ? `${color}` : '#fff',
        background: bgColor ? `${bgColor}` : '#0a84fe',
        opacity: isPressedIn ? 0.7 : disabled ? bgOpacityDisabled || 0.5 : null,
        cursor: disabled && 'default',
        transition: onClickAnimationDisabled === true ? null : 'opacity 0.2s ease-in-out',
        userSelect: 'none',
        ...style,
      }}
      onClick={onClick}
      onPointerDown={handlePointerIn}
      onPointerOut={handlePointerOut}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
