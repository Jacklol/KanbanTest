
import React from 'react';
import { ReactComponent as Human } from './icons/human.svg';
import { ReactComponent as Close } from './icons/close.svg';
import { ReactComponent as Back } from './icons/back.svg';
import { ReactComponent as redClose } from './icons/red-close.svg';
import { ReactComponent as lock } from './icons/lock.svg';
import { ReactComponent as backet } from './icons/backet.svg';
import { ReactComponent as bigLock } from './icons/big-lock.svg';
import { ReactComponent as colorBack } from './icons/color-back.svg';
import { ReactComponent as openLock } from './icons/open-lock.svg';
import { ReactComponent as flagRussia } from './icons/flag_russia.svg';
import { ReactComponent as flagBelarus } from './icons/flag_belarus.svg';
import { ReactComponent as touchId } from './icons/touch-id.svg';
import { ReactComponent as faceId } from './icons/face-id.svg';
import { colors } from '../../constants/Colors';
import { TypesIcon } from '../../types/TypesIcon';

const sprite = {
  [TypesIcon.HUMAN]: Human,
  [TypesIcon.CLOSE]: Close,
  [TypesIcon.BACK]: Back,
  [TypesIcon.REDCLOSE]: redClose,
  [TypesIcon.LOCK]: lock,
  [TypesIcon.BASKET]: backet,
  [TypesIcon.BIGLOCK]: bigLock,
  [TypesIcon.COLORBACK]: colorBack,
  [TypesIcon.OPENLOCK]: openLock,
  [TypesIcon.FLAGRUSSIAN]: flagRussia,
  [TypesIcon.FLAGBELARUS]: flagBelarus,
  [TypesIcon.TOUCHID]: touchId,
  [TypesIcon.FACEID]: faceId,
};

export const Icon = (props) => {
  const {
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
  } = props;
  const IconComponent = sprite[type];

  return (
    <IconComponent
    {...props}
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
