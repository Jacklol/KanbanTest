import React, { useEffect, useMemo } from 'react';

import { TypesIcon } from '../../../../../../types/TypesIcon';
import { Icon } from '../../../../../shared';
import { px } from '../../../../../utils';

export const ObjectOffersIcons = ({ icon }) => {
  useEffect(() => {
    console.log(icon);
  }, []);
  return (
    <div
      style={{ gap: px(8), paddingTop: px(10), paddingBottom: px(20) }}
      className="flex items-center justify-center"
    >
      <div style={{ gap: px(8) }} className="flex items-center justify-center">
        <div
          className={`flex items-center justify-center rounded-[15%] border-[1px] border-solid border-[#444444] text-white ${
            // eslint-disable-next-line sonarjs/no-duplicate-string
            icon !== 'shore' && 'opacity-30'
          }`}
          style={{ width: px(42), height: px(43) }}
          disabled
        >
          <Icon
            type={TypesIcon.SHORELANDSCAPEAVATAR}
            viewBox="0 0 31 29"
            width={px(31)}
            height={px(29)}
          />
        </div>
        <div
          className={`flex items-center justify-center rounded-[15%] border-[1px] border-solid border-[#444444] text-white ${
            icon !== 'tent' && 'opacity-30'
          }`}
          style={{ width: px(42), height: px(43) }}
          disabled
        >
          <Icon type={TypesIcon.CANOPYAVATAR} viewBox="0 0 35 27" width={px(35)} height={px(27)} />
        </div>
        <div
          className={`flex items-center justify-center rounded-[15%] border-[1px] border-solid border-[#444444] text-white ${
            icon !== 'house' && 'opacity-30'
          }`}
          style={{ width: px(42), height: px(43) }}
          disabled
        >
          <Icon type={TypesIcon.HOUSEAVATAR} viewBox="0 0 27 30" width={px(27)} height={px(30)} />
        </div>
        <div
          className={`flex items-center justify-center rounded-[15%] border-[1px] border-solid border-[#444444] text-white ${
            icon !== 'free' && 'opacity-30'
          }`}
          style={{ width: px(42), height: px(43) }}
          disabled
        >
          <Icon
            type={TypesIcon.FREEZONEAVATAR}
            viewBox="0 0 36 35"
            width={px(36)}
            height={px(35)}
          />
        </div>
        <div
          className={`flex items-center justify-center rounded-[15%] border-[1px] border-solid border-[#444444] text-white ${
            icon !== 'bath' && 'opacity-30'
          }`}
          style={{ width: px(42), height: px(43) }}
          disabled
        >
          <Icon
            type={TypesIcon.BATHHOUSEAVATAR}
            viewBox="0 0 36 33"
            width={px(36)}
            height={px(33)}
          />
        </div>
      </div>
    </div>
  );
};

export default ObjectOffersIcons;
