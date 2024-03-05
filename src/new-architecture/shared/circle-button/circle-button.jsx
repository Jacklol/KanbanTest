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
  ...props
}) => (
  <button
    {...props}
    type="button"
    aria-hidden
    style={style}
    className={`rounded-button-container relative ${noShadow ? '' : '--shadow'} group bg-white ${
      disabled ? 'opacity-30' : 'active:bg-[#39ca1c]'
    } ${active ? '!bg-[#39ca1c]' : ''} ${className || ''}`}
    onClick={disabled ? () => {} : onClick}
  >
    {children}
    <Icon
      {...icon}
      className={`${icon?.className || ''} ${disabled ? '' : 'group-active:[&_*]:fill-white'} ${
        active ? '[&_*]:!fill-white' : ''
      }`}
    />
  </button>
);

export default CircleButton;
