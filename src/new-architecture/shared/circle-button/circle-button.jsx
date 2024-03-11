import React from 'react'; // TODO: check component and rework if needed

import { Icon } from '@/components/Icon';

export const CircleButton = ({
  className,
  noShadow,
  disabled,
  onClick,
  active,
  icon,
  children,
  style,
  img,
  ...props
}) => (
  <button
    {...props}
    type="button"
    aria-hidden
    style={style}
    className={`${className || ''} rounded-button-container relative ${
      noShadow ? '' : '--shadow'
    } group bg-[#ffffff] active:!bg-[#39ca1c] ${disabled ? 'opacity-30' : ''} ${
      active ? '!bg-[#39ca1c]' : ''
    }`}
    onClick={disabled ? () => {} : onClick}
  >
    {children}
    {!img && (
      <Icon
        {...icon}
        className={`${
          icon?.className || ''
        } group-active:[&_*]:fill-white group-active:[&_*]:stroke-white ${
          active ? '[&_*]:!fill-white [&_*]:!stroke-white' : ''
        }`}
      />
    )}
  </button>
);

export default CircleButton;
