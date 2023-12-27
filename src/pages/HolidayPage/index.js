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


  return (
    <div className="global-container">
      <main>
        <HomeAddPopup  path="/user-profile">
          {state?.text && (
            <div className='flex justify-center items-center '>
              <div className='flex flex-column justify-center items-center ' style={{
                width:px(172),
              }}> <p
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  wordBreak:'break-word'
                }}
                className="font-normal opacity-50 text-center line-clamp-3 "
              >
                {state?.text}
              </p></div>
            </div>


          )}
          {state?.endTime?.hour && (
            <div className="card__popup">
              <Icon viewBox="0 0 21 28" width={px(21)} height={px(28)} type={TypesIcon.OPENLOCK} />
              <p
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
                className="font-normal opacity-50"
              >
                {`${state?.endTime?.hour} ${state?.endDate?.day}.${selectionsDate?.month?.indexOf(
                  state?.endDate?.month,
                )}.${String(state?.endDate?.year).slice(2, 4)}`}
              </p>
            </div>
          )}
        </HomeAddPopup>
      </main>
    </div>
  );
};
