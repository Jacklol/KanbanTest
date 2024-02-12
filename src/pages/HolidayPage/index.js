import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { HomeAddPopup } from '../../components/home-add-popup';
import { Icon } from '../../components/Icon';
import { selectionsDate } from '../../constants/Component';
import { formatDate } from '../../constants/Function';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';
import { useSelector } from 'react-redux';
import { authActiveIdSelector } from '../../selectors/auth';

export const HolidayPage = () => {
  const { pathname, state } = useLocation();

  const activeId = useSelector(authActiveIdSelector);

  const linkToMenu =
    activeId === 100_000_000 || activeId === undefined ? '/user-profile' : '/user-object';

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

  const renderEndTimeContent = () => {
    if (!state?.endTime?.hour) return '';

    const formattedTime = `${state.endTime.hour}`;

    const formattedData = `${formatDate({
      day: state.endDate.day,
      month: state.endDate.month,
      year: state.endDate.year,
    })}`;

    console.log(formattedData);

    return (
      <div className="card__popup">
        <Icon viewBox="0 0 21 28" width={px(21)} height={px(28)} type={TypesIcon.OPENLOCK} />
        <p style={{ fontSize: px(20), lineHeight: px(26) }} className="font-normal opacity-50">
          {formattedTime} {formattedData}
        </p>
      </div>
    );
  };

  return (
    <div className="global-container">
      <main>
        <HomeAddPopup path="/profile">
          {renderTextContent()}
          {renderEndTimeContent()}
        </HomeAddPopup>
      </main>
    </div>
  );
};

export default HolidayPage;
