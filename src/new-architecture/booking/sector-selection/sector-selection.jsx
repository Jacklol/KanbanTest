import bgBlue from '@assets/images/bg-blue.jpg';
import React from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { TypesIcon } from '../../../types/TypesIcon';
import { Icon } from '../../shared';
import { DraggableModal } from '../../shared/modal';
import { px } from '../../utils';
import { useBooking } from '../hooks';
import { Calendar } from '../shared/calendar';
import { Header } from '../shared/header';

export const SectorSelection = () => {
  const {
    setData: setBooking,
    data: { locations, object, selectedLocationId },
  } = useBooking();
  const navigate = useNavigate();

  return (
    <main>
      <DraggableModal
        onClose={() => {
          navigate(`/booking/${object?.id}/filter`);
        }}
      >
        <div>
          <Header
            showHeaderTitle
            showLeftBackButton={false}
            showCrossButton={false}
            rightChildElement={false}
            backHandler={() => {
              navigate(`/booking/${object?.id}/filter`);
            }}
          />
          <div
            style={{
              // TODO: fixed
              height: false ? '100%' : '100vh',
              paddingRight: px(15),
              paddingBottom: px(15),
              paddingLeft: px(15),
              backgroundImage: `url(${bgBlue})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: '100% auto',
              backgroundPosition: 'center top',
              backgroundAttachment: 'fixed',
            }}
          >
            <div
              className="flex justify-between"
              style={{
                paddingTop: px(10),
                paddingBottom: px(10),
              }}
            >
              <button
                className="flex items-center justify-center"
                type="button"
                style={{
                  width: px(45),
                  height: px(45),
                }}
              >
                <Icon
                  type={TypesIcon.CALENDARSELECTED}
                  viewBox="0 0 25 27.5"
                  width={px(25)}
                  height={px(27.5)}
                />
              </button>
              <button
                className="relative flex items-center justify-center"
                type="button"
                style={{
                  width: px(45),
                  height: px(45),
                }}
              >
                {/* TODO: icon changed when type changed */}
                <Icon
                  type={TypesIcon.SHORE}
                  viewBox="0 0 30.31 28.63"
                  width={px(30.31)}
                  height={px(28.63)}
                />
                <div
                  className="absolute"
                  style={{
                    right: px(-6),
                    top: 0,
                  }}
                >
                  <Icon
                    type={TypesIcon.CIRCLEPLUS}
                    viewBox="0 0 23 23"
                    width={px(23)}
                    height={px(23)}
                  />
                </div>
              </button>
              <button
                className="flex items-center justify-center"
                type="button"
                style={{
                  width: px(45),
                  height: px(45),
                }}
              >
                <Icon
                  style={{
                    opacity: '50%',
                  }}
                  type={TypesIcon.SETTINGSBOOKING}
                  width={px(20)}
                  height={px(19)}
                  viewBox="0 0 20 19"
                />
              </button>
              <Link
                className="flex items-center justify-center"
                onClick={() => {}}
                to={`/booking/${object?.id}/access-reservation`}
                style={{
                  width: px(45),
                  height: px(45),
                }}
              >
                <Icon
                  style={{
                    opacity: '50%',
                  }}
                  type={TypesIcon.SEVENLITE}
                  width={px(43)}
                  height={px(36)}
                  viewBox="0 0 43 36"
                />
              </Link>
              <button
                className="flex items-center justify-center"
                type="button"
                style={{
                  width: px(45),
                  height: px(45),
                }}
              >
                <Icon
                  style={{
                    opacity: '50%',
                  }}
                  type={TypesIcon.BIGSORTWHITE}
                  width={px(24)}
                  height={px(23.61)}
                  viewBox="0 0 24 23.61"
                />
              </button>
            </div>
            <div>
              <Calendar horizontal />
            </div>
            <div
              className="opacyty-50"
              style={{
                color: 'white',
              }}
            >
              <h3
                style={{
                  fontSize: px(32),
                }}
              >
                Поиск по дате
              </h3>
              <p>
                Чтобы загрузить объекты, выберите нажатием нужные даты, прокручивая влево - вправо,
                календарную сетку. Параметры заезда и выезда отобразятся на календаре если выделить
                объект нажатием. Синим цветом отображается итоговая сумма
              </p>
            </div>
          </div>
        </div>
      </DraggableModal>
    </main>
  );
};
export default SectorSelection;
