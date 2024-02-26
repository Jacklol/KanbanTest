import React from 'react';

import { TypesIcon } from '../../../types/TypesIcon';
import { px } from '../../utils';
import { Icon } from '../icon';

export const BackButton = ({ onClick }) => (
  <div
    aria-hidden
    className="cursor-pointer"
    style={{ padding: `${px(20)} ${px(0)} ${px(20)} ${px(15)}` }}
    onClick={onClick}
  >
    <Icon type={TypesIcon.COLORBACK} viewBox="0 0 11.6 19.76" width={px(11.6)} height={px(19.76)} />
  </div>
);

export default BackButton;
