import React from 'react';
import RoundedButton from './rounded-button';
import { Icon } from './Icon';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';

export const ReturnButton = () => {
  return (
    <RoundedButton bgColor='rgba(255, 255, 255, 0.5)' bgShadow>
      <Icon type={TypesIcon.COLORBACK} viewBox='0 0 11.6 19.76' width={px(11.6)} height={px(19.76)} />
    </RoundedButton>
  );
};

export default ReturnButton;
