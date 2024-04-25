import React from 'react'; // TODO: check and refactor

import { px } from '../../../constants/Px/index';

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
  border,
  bgOpacityDisabled,
  marginTop,
  marginBottom,
  borderRadius,
  ...props
}) => (
  <button
    {...props}
    type="button"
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
      border: border ? '1px solid rgba(0, 0, 0, 0.3)' : 'none',
      borderRadius: borderRadius === undefined ? px(25) : px(borderRadius),
      color: color ? `${color}` : '#fff',
      background: bgColor === undefined ? '#0a84fe' : `${bgColor}`,
      opacity: disabled ? bgOpacityDisabled || 0.5 : undefined,
      cursor: disabled && 'default',
      ...style,
    }}
    onClick={onClick}
    disabled={disabled}
  >
    {children}
  </button>
);

export default Button;
