/* eslint-disable react/jsx-no-useless-fragment */
import React, { useMemo, useState } from 'react';

import { startReservation } from '../../../../api/booking';
import { CustomAlert } from '../../../../components';
import { TypesIcon } from '../../../../types/TypesIcon';
import { Icon } from '../../../shared';
import { px } from '../../../utils';
import { useBooking } from '../../hooks';

const ReservationStatusType = {
  PENDING: 'PENDING',
  CANCELLED: 'CANCELLED',
  REJECTED: 'REJECTED',
  CONFIRMED: 'CONFIRMED',
};

export const GuestCard = ({ reserve, guest }) => {
  const [showAlert, setShowAlert] = useState(false);

  const { updateFunction: updateBookingFunc } = useBooking();

  const countOfGaranties = useMemo(() => {
    let count = 0;
    if (guest?.departure?.images[0]) count += 1;
    if (guest?.sport_achivment?.club) count += 1;
    if (guest?.sport_achivment?.team) count += 1;
    if (guest?.sport_achivment?.image) count += 1;
    if (guest?.recomendations[0]) count += 1;

    return count;
  }, [JSON.stringify(guest)]);

  return (
    <div
      className="flex flex-col items-center"
      style={{
        width: px(140),
        height: px(388),
        paddingTop: px(20),
        borderColor: '#444444',
        borderWidth: px(1),
        borderRadius: px(15),
      }}
    >
      <>
        <div style={{ marginBottom: px(20) }}>
          <div>
            <div
              style={{
                transform: `rotateZ(${0}deg)`,
                transformOrigin: '50% 50%',
                width: px(32),
                height: px(38.5),
              }}
            >
              <div className="relative">
                <div
                  style={{
                    transform: `scaleX(0.95)`,
                    transformOrigin: '50% 50%',
                  }}
                  className="absolute"
                >
                  <div
                    style={{
                      borderRadius: '50% 50% 50% 0',
                      transformOrigin: '50% 50%',
                      transform: `rotateZ(-45deg)`,
                      width: px(32),
                      height: px(32),
                      background: '#0A84FE',
                    }}
                  />
                </div>
                <div
                  className="absolute w-full rounded-full"
                  style={{
                    height: px(32),
                    padding: px(1.5),
                    background: '#0A84FE',
                  }}
                >
                  <div
                    className="isolate flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-black"
                    style={{
                      transform: `rotateZ(${0}deg)`,
                      background: 'white',
                    }}
                  >
                    {guest?.avatar?.url ? (
                      <img
                        className="h-full w-full"
                        src={`${import.meta.env?.VITE_REACT_APP_STATIC_URL}${guest?.avatar?.url}`}
                        alt="pin"
                      />
                    ) : guest?.name ? (
                      <span
                        style={{
                          fontSize: px(15),
                          fontWeight: 400,
                        }}
                      >
                        {guest?.name[0].toUpperCase()}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <div style={{ paddingTop: px(20) }}>
          <p
            style={{
              marginBottom: px(19),
              fontSize: px(15),
              lineHeight: px(20),
              fontWeight: 400,
              color: '#0A84FE',
            }}
          >
            КАРТА ГОСТЯ
          </p>
          <p
            style={{
              marginBottom: px(10),
              fontSize: px(10),
              lineHeight: px(14),
              color: '#FFFFFF',
              opacity: 0.5,
            }}
          >
            ОЦЕНКА
          </p>
          <div style={{ gap: px(4.5), marginBottom: px(19) }} className="flex">
            {[1, 2, 3, 4, 5].map(item => (
              <Icon
                key={item}
                viewBox="0 0 15 16"
                width={px(15)}
                height={px(16)}
                type={TypesIcon.LITTLEFEEDBACKSTARFILL}
                fill="#FFF"
              />
            ))}
          </div>
          <p
            style={{
              marginBottom: px(10),
              fontSize: px(10),
              lineHeight: px(14),
              color: '#FFFFFF',
              opacity: 0.5,
            }}
          >
            ГАРАНТИИ
          </p>
          <div className="flex" style={{ gap: px(5), marginBottom: px(42) }}>
            {[1, 2, 3, 4, 5, 6].map(item => {
              if (item <= countOfGaranties)
                return (
                  <div
                    key={item}
                    style={{
                      width: px(15),
                      height: px(4),
                      backgroundColor: '#0A84FE',
                      border: '#0A84FE',
                    }}
                  />
                );
              return (
                <div
                  key={item}
                  style={{ width: px(15), height: px(4), border: '1px solid #0A84FE' }}
                />
              );
            })}
          </div>
          <div
            className="flex flex-wrap content-between justify-between"
            style={{ width: px(118), height: px(89), paddingRight: px(9) }}
          >
            <div>
              <Icon viewBox="0 0 47 47" width={px(47)} height={px(47)} type={TypesIcon.PHONERED} />
            </div>
            <div style={{ paddingTop: px(9) }}>
              <Icon viewBox="0 0 50 50" width={px(29)} height={px(29)} type={TypesIcon.TELEGRAM} />
            </div>
            <div style={{ paddingLeft: px(9) }}>
              <Icon
                viewBox="29.865 29.999"
                width={px(30)}
                height={px(30)}
                type={TypesIcon.WHATSAPP}
              />
            </div>
            <div>
              <Icon
                viewBox="0 0 28.814 31.106"
                width={px(28.81)}
                height={px(31.11)}
                type={TypesIcon.VIBERSMALL}
              />
            </div>
          </div>
        </div> */}
        <div>
          <p
            style={{
              marginBottom: px(39),
              fontSize: px(10),
              lineHeight: px(14),
              color: '#FFFFFF',
              opacity: 0.5,
            }}
          >
            СООБЩИТЕ О ЗАЕЗДЕ
          </p>
          <p
            aria-hidden
            style={{
              marginBottom: px(41),
              fontSize: px(15),
              lineHeight: px(20),
              fontWeight: 400,
              color: '#0A84FE',
              textAlign: 'center',
            }}
            onClick={() => setShowAlert(true)}
          >
            ЗАЕХАЛ
          </p>
        </div>
        <div>
          <Icon
            viewBox="0 0 32.988 41.772"
            width={px(19.59)}
            height={px(24.81)}
            type={TypesIcon.CONFIRMGREEN}
          />
        </div>
        {/* <p style={{ marginBottom: px(23), fontSize: px(10), lineHeight: px(14) }}>
          ВОЗВРАТ ПОДТВЕРЖДЕН
        </p>
        <div>
          <Icon
            viewBox="0 0 32.988 41.772"
            width={px(19.59)}
            height={px(24.81)}
            type={TypesIcon.CONFIRMGREEN}
          />
        </div> */}
      </>
      {showAlert && (
        <CustomAlert
          onClickButtonSubmit={() => {
            startReservation(reserve?.id)
              .then(() => updateBookingFunc())
              .catch(error => console.log(error))
              .finally(() => setShowAlert(false));
          }}
          onClickButtonClose={() => setShowAlert(false)}
          title="Подтверждаете действие?"
          single
          buttonLeftText="Нет"
          buttonRightText="Да"
        />
      )}
    </div>
  );
};

export default GuestCard;
