import { px } from '@utils/px';
import React from 'react';

const Avatar = ({ url, firstName }) => (
  <div
    style={{ height: px(40), width: px(40) }}
    className="flex items-center justify-center rounded-[50%] border-[1px] border-solid border-black border-opacity-50"
  >
    {url ? (
      <img
        alt="avatar"
        style={{
          width: px(40),
          height: px(40),
          borderRadius: px(40),
        }}
        src={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${url}`}
      />
    ) : (
      <p className="font-light text-black" style={{ fontSize: px(32), lineHeight: px(43) }}>
        {firstName?.charAt(0)?.toUpperCase()}
      </p>
    )}
  </div>
);
export default Avatar;
