import { HomeAddPopup } from '../../components/home-add-popup';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { TypesIcon } from '../../types/TypesIcon';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import {
  selectionsDate,
  blockTheAccountPageTimeData as timeData,
  timeDate,
} from '../../constants/Component';
export const HolidayPage = () => {
  const { pathname, state } = useLocation();
  console.log('state', state);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className='global-container'>
      <main>
        <HomeAddPopup path='/user-profile'>
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className='opacity-50 font-normal'
          >
            {state?.text}
          </p>

          <div className={`card__popup`}>
            <Icon viewBox='0 0 21 28' width={px(21)} height={px(28)} type={TypesIcon.OPENLOCK} />
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
              className='opacity-50 font-normal'
            >
             {`${state?.endTime?.hour} ${state?.endDate?.day}.${selectionsDate?.month?.indexOf(state?.endDate?.month)}.${String(
                state?.endDate?.year,
                        ).slice(2, 4)}`}
            </p>
          </div>
        </HomeAddPopup>
      </main>
    </div>
  );
};
