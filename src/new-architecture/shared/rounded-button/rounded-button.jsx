import React from 'react'; // TODO: check component and rework if needed

export const RoundedButton = ({
  className,
  style,
  bgColor,
  bgShadow,
  active,
  disabled,
  onClick,
  ...props
}) => (
  <div
    {...props}
    aria-hidden
    className={` ${
      active
        ? `rounded-button-container relative hover:after:absolute hover:after:inset-0 hover:after:block hover:after:rounded-[80px] hover:after:bg-black hover:after:opacity-30 hover:after:content-[""]`
        : 'rounded-button-container '
    }
            ${bgShadow ? '--shadow' : ''} ${className || ''} ${disabled && 'opacity-30'} `}
    style={{
      backgroundColor: bgColor || '#fff',
      ...style,
    }}
    onClick={disabled ? undefined : onClick}
  >
    {props.children}
  </div>
);

export default RoundedButton;
