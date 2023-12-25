import React from 'react';
import { px } from '../constants/Px';
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';

export const SettingProfileBlackArrowSquare = ({noSearch}) => {
  return (
    <div
      className=' relative '
      style={{
        marginTop:noSearch? px(0): px(102),
        marginLeft:noSearch? px(0): px(125),
        height: px(70),
        width: px(70),
      }}
    >
      <div className='transform rotate-90  absolute  ' style={{ top: px(6), left: px(24.5) }}>
        <Icon type={TypesIcon.ARROWLEFT} viewBox='0 0 21 14' width={px(21)} height={px(14)} />
      </div>
      <div
        className='flex flex-row  absolute '
        style={{ top: px(28), left: px(0), gap: px(1.6) }}
      >
        <Icon type={TypesIcon.ARROWLEFT} viewBox='0 0 21 14' width={px(21)} height={px(14)} />

        {!noSearch?
          <div
            style={{
              paddingLeft: px(4.4),
            }}
          >
          <Icon
            type={TypesIcon.BLACKSEARCH}
            viewBox='0 0 21.357 21.358'
            width={px(21.36)}
            height={px(21.36)}
          /></div> : <div style={{
            height:px(28),
            width:px(28)
          }}></div>
        }


        <Icon  type={TypesIcon.ARROWRIGHT} viewBox='0 0 21 14' width={px(21)} height={px(14)} />
      </div>
      <div className='transform rotate-90  absolute ' style={{ bottom: px(4), left: px(24.5) }}>
        <Icon type={TypesIcon.ARROWRIGHT} viewBox='0 0 21 14' width={px(21)} height={px(14)} />
      </div>
    </div>
  );
};

export default SettingProfileBlackArrowSquare;