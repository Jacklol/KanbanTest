import { COLORS } from '@colors';
import { px } from '@constants/Px';
import React from 'react'; // TODO: check and refactor

import { useOnPressAnimation } from '@/new-architecture/hooks/use-on-press-animation';

export const Button = ({
  className,
  style,
  onClick,
  children,
  disabled = false,
  color,
  bgColor,
  fontSize,
  lineHeight,
  fontWeight = 400,
  height,
  border,
  bgOpacityDisabled,
  marginTop,
  marginBottom,
  borderRadius,
  onClickAnimationDisabled = false,
  ...props
}) => {
  const { isPressedIn, handlePointerDown, handlePointerUp, handlePointerOut } = useOnPressAnimation(
    {
      disabled: onClickAnimationDisabled || disabled,
    },
  );

  return (
    <button
      {...props}
      type="button"
      className={`button ${className || ''}  
      ${bgColor ? `active:bg-[${bgColor}]` : 'active:bg-[#0873de]'}
       ${bgColor ? `hover:bg-[${bgColor}]` : 'hover:bg-[#087bef]'}
       ${fontWeight ? `font-[${fontWeight}]` : 'font-normal'}
       `}
      style={{
        height: px(height || 50),
        marginTop: px(marginTop),
        marginBottom: px(marginBottom),
        fontSize: px(fontSize || 20),
        lineHeight: px(lineHeight || 26),
        color: color ? `${color}` : COLORS.white,
        background: bgColor === undefined ? COLORS.blueVivid : `${bgColor}`,
        border: border ? '1px solid rgba(0, 0, 0, 0.3)' : null,
        borderRadius: borderRadius === undefined ? px(25) : px(borderRadius),
        opacity: isPressedIn ? 0.7 : disabled ? bgOpacityDisabled || 0.5 : null,
        transition: onClickAnimationDisabled === true ? null : 'opacity 0.2s ease-in-out',
        cursor: disabled ? 'default' : 'pointer',
        userSelect: 'none',
        ...style,
      }}
      onClick={onClick}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerOut={handlePointerOut}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
