import React from 'react';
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
  bgColorHover,
  bgColorActive,
  bgColorDisabled,
  bgOpacityDisabled,
  marginTop,
  marginBottom,
  borderRadius,
  ...props
}) => {

  return (
    <button
      {...props}
      className={`button ${className || ''}  
      
      ${bgColorActive ? `active:bg-[${bgColorActive}]` : 'active:bg-[#0873de]'}
      
       
       ${color ? `text-[${color}]` : 'text-[#fff]'}
       ${bgColor ? `bg-[${bgColor}]` : 'bg-[#0a84fe]'}
       ${bgColorHover ? `hover:bg-[${bgColorHover}]` : 'hover:bg-[#087bef]'}
       ${bgOpacityDisabled ? `disabled:bg-opacity-${bgOpacityDisabled}` : 'disabled:bg-opacity-50'}
      
       ${fontWeight ? `font-[${fontWeight}]` : 'font-normal'}
       ${bgColorDisabled ? `disabled:bg-[${bgColorDisabled}]` : 'disabled:bg-[#0a84fe]'}
       `}
      style={{
        fontSize: px(fontSize || 20),
        lineHeight: px(lineHeight || 26),
        height: px(height || 50),
        marginTop: px(marginTop),
        marginBottom: px(marginBottom),
        borderRadius: borderRadius != undefined ? px(borderRadius) : px(25),
        color: color ? `${color}` : '#fff',
        ...style
      }}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
