import React from 'react';

import { px } from '../../constants/Px';

export const ImgLogoHeader = ({ activeType, logo, eventSelectorData, competition }) => {
  if (
    activeType === 'object' ||
    activeType === 'competition' ||
    activeType === 'administeredCompetition' ||
    activeType === 'administeredObject'
  ) {
    const data =
      activeType === 'object' || activeType === 'administeredObject'
        ? eventSelectorData
        : competition;

    const logoAttachment = eventSelectorData?.EventAttachment?.find(
      attachment => attachment.type === 'LOGO',
    );
    const logoObjAdmin = logoAttachment?.imageUrl;

    return logo || logoObjAdmin ? (
      <img
        alt="avatar"
        style={{
          width: px(40),
          height: px(40),
          borderRadius: px(40),
          border: '1px solid gray',
        }}
        src={`${process.env.REACT_APP_STATIC_URL}${logo || logoObjAdmin}`}
      />
    ) : (
      <div
        style={{ height: px(40), width: px(40) }}
        className="flex items-center justify-center rounded-[50%] border-[1px] border-solid border-black border-opacity-50"
      >
        <p className="font-light text-black" style={{ fontSize: px(32), lineHeight: px(43) }}>
          {data?.name?.charAt(0)?.toUpperCase()}
        </p>
      </div>
    );
  }

  return null;
};
