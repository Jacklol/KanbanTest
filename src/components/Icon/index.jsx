import { colors } from '@/constants/Colors';
import {TypesIcon} from '@types/TypesIcon';
import React from 'react';
import { ReactComponent as Human } from './icons/human.svg';
import { ReactComponent as Close } from './icons/close.svg';

const sprite = {
  [TypesIcon.HUMAN]: Human,
  [TypesIcon.CLOSE]: Close,
};

export const Icon = ({
  type,
  xmlns = 'http://www.w3.org/2000/svg',
  xmlnsXlink = 'http://www.w3.org/1999/xlink',
  viewBox = '0 0 24 24',
  width = '24px',
  height = '24px',
  fill = colors.brown,
  color = '',
  onClick,
  onMouseDown,
  opacity,
  strokeOpacity,
  fillOpacity,
  className,
  onMouseOver,
}) => {
  const IconComponent = sprite[type];

  return (
    <IconComponent
      onClick={onClick}
      xmlns={xmlns}
      xmlnsXlink={xmlnsXlink}
      viewBox={viewBox}
      width={width}
      height={height}
      fill={fill}
      stroke={color}
      className={className}
      onMouseDown={onMouseDown}
      opacity={opacity}
      strokeOpacity={strokeOpacity}
      fillOpacity={fillOpacity}
      onMouseOver={onMouseOver}
    />
  );
};
