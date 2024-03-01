import React from 'react';

import { TypesIcon } from '../../../types/TypesIcon';
import { px } from '../../utils';
import { Icon } from '../icon';

export const BackButton = ({ onClick, marker }) => (
  <div
    aria-hidden
    className="relative cursor-pointer"
    style={{ padding: `${px(20)} ${px(0)} ${px(20)} ${px(15)}` }}
    onClick={onClick}
  >
    <Icon type={TypesIcon.COLORBACK} viewBox="0 0 11.6 19.76" width={px(11.6)} height={px(19.76)} />
    {marker && (
      <div className="absolute " style={{ top: px(0.9), right: px(17) }}>
        <Icon type={TypesIcon.MARKER} viewBox="0 0 25 37.357" width={px(25)} height={px(37.357)} />
      </div>
    )}
  </div>
);

export default BackButton;
