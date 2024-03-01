import React from 'react';

import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';

export const HeaderColorBack = ({ onClick }) => (
  <div
    aria-hidden
    className="cursor-pointer"
    style={{ padding: `${px(20)} ${px(0)} ${px(20)} ${px(15)}` }}
    onClick={onClick}
  >
    <Icon type={TypesIcon.COLORBACK} viewBox="0 0 11.6 19.76" width={px(11.6)} height={px(19.76)} />
  </div>
);

export default HeaderColorBack;
