import React from 'react';

import { TypesIcon } from '../../../../../../types/TypesIcon';
import { Icon } from '../../../../../shared';
import { px } from '../../../../../utils';

export const ObjectOffersIcons = ({ icons }) => (
  <div style={{ gap: px(8) }} className="flex items-center justify-center">
    <div style={{ gap: px(8) }} className="flex items-center justify-center">
      {icons?.map(icon => (
        <div
          key={icon}
          className="flex items-center justify-center rounded-[15%] border-[1px] border-solid border-[#444444]"
          style={{ width: px(42), height: px(43) }}
        >
          {icon === 'shore' && (
            <Icon
              type={TypesIcon.SHORELANDSCAPEAVATAR}
              viewBox="0 0 31 29"
              width={px(31)}
              height={px(29)}
            />
          )}
          {icon === 'free' && (
            <Icon
              type={TypesIcon.FREEZONEAVATAR}
              viewBox="0 0 36 35"
              width={px(36)}
              height={px(35)}
            />
          )}
          {icon === 'bath' && (
            <Icon
              type={TypesIcon.BATHHOUSEAVATAR}
              viewBox="0 0 36 33"
              width={px(36)}
              height={px(33)}
            />
          )}
          {icon === 'house' && (
            <Icon type={TypesIcon.HOUSEAVATAR} viewBox="0 0 27 30" width={px(27)} height={px(30)} />
          )}
          {icon === 'canopy' && (
            <Icon
              type={TypesIcon.CANOPYAVATAR}
              viewBox="0 0 35 27"
              width={px(35)}
              height={px(27)}
            />
          )}
        </div>
      ))}
    </div>
  </div>
);

export default ObjectOffersIcons;
