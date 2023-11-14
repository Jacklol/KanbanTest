import React from 'react';
import { px } from '../constants/Px';
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';

export const SettingProfileWhiteArrowSquare = () => {
  return (
    <div
      className=' relative '
      style={{
        marginTop: px(102),
        marginLeft: px(125),
        height: px(70),
        width: px(70),
      }}
    >
      <div className='transform rotate-90  absolute  ' style={{ top: px(6), left: px(24.5) }}>
        <Icon type={TypesIcon.ARROWLEFTWHITE} viewBox='0 0 21 14' width={px(21)} height={px(14)} />
      </div>
      <div
        className='flex flex-row  absolute '
        style={{ top: px(28), left: px(0), gap: px(1.6) }}
      >
        <Icon type={TypesIcon.ARROWLEFTWHITE} viewBox='0 0 21 14' width={px(21)} height={px(14)} />
        <div
          style={{
            paddingLeft: px(4.4),
          }}
        >
          <Icon
            type={TypesIcon.WHITESEARCH}
            viewBox='0 0 21.357 21.358'
            width={px(21.36)}
            height={px(21.36)}
          />
        </div>

        <Icon  type={TypesIcon.ARROWRIGHTWHITE} viewBox='0 0 21 14' width={px(21)} height={px(14)} />
      </div>
      <div className='transform rotate-90  absolute ' style={{ bottom: px(4), left: px(24.5) }}>
        <Icon type={TypesIcon.ARROWRIGHTWHITE} viewBox='0 0 21 14' width={px(21)} height={px(14)} />
      </div>
    </div>
  );
};

export default SettingProfileWhiteArrowSquare;