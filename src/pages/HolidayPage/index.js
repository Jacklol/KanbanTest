import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { HomeAddPopup } from '../../components/home-add-popup';
import { Icon } from '../../components/Icon';
import { selectionsDate } from '../../constants/Component';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';

export const HolidayPage = () => {
  const { pathname, state } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const renderTextContent = () => {
    if (!state?.text) return '';

    return (
      <div className="flex items-center justify-center">
        <div style={{ width: px(172) }}>
          <p
            style={{ fontSize: px(20), lineHeight: px(26), wordBreak: 'break-word' }}
            className="line-clamp-3 text-center font-normal opacity-50"
          >
            {state.text}
          </p>
        </div>
      </div>
    );
  };
  console.log(selectionsDate.month.indexOf(state.endDate.month));
  const renderEndTimeContent = () => {
    if (!state?.endTime?.hour) return '';

    const formattedDate = `${state.endTime.hour} ${state.endDate.day}.${
      selectionsDate.month.indexOf(state.endDate.month) + 1
    }.${String(state.endDate.year).slice(2, 4)}`;

    return (
      <div className="card__popup">
        <Icon viewBox="0 0 21 28" width={px(21)} height={px(28)} type={TypesIcon.OPENLOCK} />
        <p style={{ fontSize: px(20), lineHeight: px(26) }} className="font-normal opacity-50">
          {formattedDate}
        </p>
      </div>
    );
  };

  return (
    <div className="global-container">
      <main>
        <HomeAddPopup path="/user-profile">
          {renderTextContent()}
          {renderEndTimeContent()}
        </HomeAddPopup>
      </main>
    </div>
  );
};

export default HolidayPage;
