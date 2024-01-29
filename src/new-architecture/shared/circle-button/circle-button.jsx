import React from 'react'; // TODO: check component and rework if needed

import { Icon } from '../icon';

export const CircleButton = ({
  className,
  noShadow,
  disabled,
  onClick,
  active,
  icon,
  children,
  ...props
}) => (
  <button
    {...props}
    type="button"
    aria-hidden
    className={`rounded-button-container relative ${
      noShadow ? '' : '--shadow'
    } group bg-white active:bg-[#39ca1c] ${disabled ? 'opacity-30' : ''} ${
      active ? '!bg-[#39ca1c]' : ''
    }`}
    onClick={disabled ? () => {} : onClick}
  >
    {children}
    <Icon
      {...icon}
      className={`${icon?.className || ''} group-active:[&_*]:fill-white ${
        active ? '[&_*]:!fill-white' : ''
      }`}
    />
  </button>
);

export default CircleButton;
