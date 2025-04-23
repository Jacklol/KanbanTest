import { COLORS } from '@colors';
import { Banner } from '@components';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import React, { useMemo } from 'react';
import QRCode from 'react-qr-code';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { useParams, useSearchParams } from 'react-router-dom';

import { authActiveIdSelector } from '@/selectors/auth';

import { LogoIcon } from '../../../icons';
import { CircleButton, Icon } from '../../../shared';
import { DraggableModal } from '../../../shared/modal';
import { ReservationStatus } from '../../constants/types';
import { useBooking } from '../../hooks';

export const Tiket = () => {
  const {
    data: { object, user, reservationFromId },
  } = useBooking();

  const activeId = useSelector(authActiveIdSelector);
  console.log('reservationFromId', reservationFromId?.status);

  const isCurrentObjectReservation =
    activeId === reservationFromId?.sections?.[0]?.location.eventId;

  const { id: objectId, ticketId } = useParams();
  const [searchParams] = useSearchParams();
  const scanner = searchParams.get('scanner');
  const withHistoryBackNavigation = searchParams.get('withHistoryBackNavigation') === 'true';
  const navigate = useNavigate();

  const isUserOwnerObject = useMemo(() => object?.createdById === user?.id, [user, object]);

  const handleOnClickShare = async () => {
    if (navigator?.share) {
      try {
        await navigator.share({
          title: 'Booking Fishing',
          text: 'Забронированный обьект',
          url: `booking/${objectId}/ticket/${ticketId}`,
        });
      } catch (error) {
        console.error(error);
      }
    }
  };

  const scannerConfirmStatus =
    isCurrentObjectReservation &&
    (reservationFromId?.status === ReservationStatus.CONFIRMED ||
      reservationFromId?.status === ReservationStatus.START);

  const defaultConfirmStatus =
    reservationFromId?.status === ReservationStatus.CONFIRMED ||
    reservationFromId?.status === ReservationStatus.START;

  const confirmStatus = scanner ? scannerConfirmStatus : defaultConfirmStatus;

  const rejectStatus = scanner ? !scannerConfirmStatus : !defaultConfirmStatus;

  const isAnotherObject = scanner && !isCurrentObjectReservation;

  return (
    <main>
      <DraggableModal
        stroke={COLORS.white}
        popupLineStyle={{ backgroundImage: `linear-gradient(to right, black, #13125E)` }}
        isShowClosePopupLine
        onClose={() => {
          if (withHistoryBackNavigation && window.history.length > 1) window.history.back();
          else navigate(`/object/${objectId}`);
        }}
      >
        <div
          className="relative"
          style={{
            height: '100dvh',
            backgroundImage: `linear-gradient(to right, black, #13125E)`,
            minHeight: px(568),
            paddingLeft: px(15),
            paddingRight: px(15),
          }}
        >
          <div
            className="flex flex-row justify-between"
            style={{
              position: 'relative',
              marginBottom: px(20),
              marginTop: px(-20),
              zIndex: 40,
            }}
          >
            <Icon
              style={{ marginTop: px(14) }}
              type={TypesIcon.BOOKINGICON}
              viewBox="0 0 29.01 33.31"
              width={px(29.01)}
              height={px(33.31)}
            />

            <div className="flex items-end opacity-50">
              <h4
                className="font-light"
                style={{
                  color: 'white',
                  fontSize: px(32),
                  lineHeight: px(32),
                  marginTop: px(29),
                  zIndex: 1,
                }}
              >
                Билет
              </h4>
            </div>

            <Icon
              style={{ marginTop: px(15) }}
              type={TypesIcon.LISTBOOKINGICON}
              viewBox="0 0 30 30"
              width={px(30)}
              height={px(30)}
            />
          </div>
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: px(10),
              width: px(290),
              height: px(318),
              zIndex: -2,
            }}
          >
            {/* style component start */}
            <div className="flex w-full justify-center">
              <div
                style={{
                  width: px(68),
                  height: px(26),
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    marginTop: px(-35),
                    zIndex: 0,
                    backgroundColor: '#050730',
                    borderRadius: '50%',
                    width: px(68),
                    height: px(52),
                  }}
                />
              </div>
            </div>
            {/* style component end */}
            <div
              className="flex justify-between"
              style={{
                paddingLeft: px(35),
                paddingRight: px(31),
                marginTop: px(-10),
                marginBottom: px(15),
              }}
            >
              <div
                className="flex items-center justify-center "
                style={{
                  width: px(45),
                  height: px(45),
                  boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.16)',
                  borderRadius: px(15),
                }}
              >
                <LogoIcon
                  style={{
                    width: px(28.95),
                    height: px(32.35),
                    paddingLeft: px(5),
                  }}
                />
              </div>
              <div className="flex flex-col items-end">
                <p
                  className="font-normal"
                  style={{
                    fontSize: px(10),
                    lineHeight: px(12),
                  }}
                >
                  НОМЕР БРОНИ
                </p>
                <p
                  className="font-normal"
                  style={{
                    fontSize: px(20),
                    lineHeight: px(34),
                  }}
                >
                  {ticketId}
                </p>
              </div>
            </div>
            <div
              style={{
                marginBottom: px(14),
              }}
            >
              <Banner style={{ padding: `${px(10)} 0`, height: 'max-content' }} />
            </div>
            <div className="flex justify-center">
              {(isUserOwnerObject || scanner) && reservationFromId?.status && (
                <div>
                  {confirmStatus && (
                    <div
                      className="flex items-center justify-center "
                      style={{
                        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.16)',
                        width: px(130),
                        height: px(130),
                        borderRadius: px(15),
                      }}
                    >
                      <Icon
                        viewBox="0 0 32.99 41.77"
                        width={px(32.99)}
                        height={px(41.77)}
                        type={TypesIcon.CONFIRMGREEN}
                      />
                    </div>
                  )}
                  {rejectStatus && (
                    <div
                      className="flex flex-col items-center justify-center"
                      style={{
                        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.16)',
                        width: px(130),
                        height: px(130),
                        borderRadius: px(15),
                      }}
                    >
                      <Icon
                        style={{ marginBottom: px(24) }}
                        viewBox="0 0 41 41"
                        width={px(41)}
                        height={px(41)}
                        type={TypesIcon.REDCLOSEMIN}
                      />
                      <p
                        className="text-center font-normal"
                        style={{
                          fontSize: px(15),
                          lineHeight: px(18),
                        }}
                      >
                        {isAnotherObject
                          ? 'Билет принадлежит другому объекту размещения'
                          : 'ОТМЕНА ИЛИ ОТКАЗ В ЗАЕЗДЕ'}
                      </p>
                    </div>
                  )}
                </div>
              )}
              {!isUserOwnerObject && reservationFromId?.user?.id === user?.id && (
                <div
                  className="flex items-center justify-center"
                  style={{
                    marginTop: px(6),
                    width: px(114),
                    height: px(114),
                    padding: px(5),
                    backgroundColor: ticketId ? 'white' : 'none',
                  }}
                >
                  <QRCode
                    value={`${import.meta.env.VITE_REACT_APP_SITE_URL}/booking/${objectId}/ticket/${ticketId}`}
                  />
                </div>
              )}
            </div>
          </div>
          <div
            style={{ marginTop: px(20), display: 'flex', justifyContent: 'center', gap: px(10) }}
          >
            {isUserOwnerObject && (
              <CircleButton
                icon={{
                  type: TypesIcon.INFO,
                  viewBox: '0 0 16 50',
                  width: px(16),
                  height: px(50),
                }}
                disabled={isAnotherObject}
                onClick={() => {
                  navigate(`/booking/${objectId}/bookable-object/ticket/${ticketId}`);
                }}
              />
            )}
            {!isUserOwnerObject && (
              <>
                <CircleButton
                  icon={{
                    type: TypesIcon.INFO,
                    viewBox: '0 0 16 50',
                    width: px(16),
                    height: px(50),
                  }}
                  disabled={isAnotherObject}
                  onClick={() => {
                    navigate(`/booking/${objectId}/bookable-object/ticket/${ticketId}`);
                  }}
                />
                <CircleButton
                  icon={{
                    type: TypesIcon.SEND,
                    viewBox: '0 0 23 28.5',
                    width: px(23),
                    height: px(28.5),
                  }}
                  onClick={handleOnClickShare}
                />
                <CircleButton
                  icon={{
                    type: TypesIcon.EYEICONBLUE,
                    viewBox: '0 0 26.47 16.87',
                    width: px(26.47),
                    height: px(16.87),
                  }}
                  onClick={() => {
                    navigate(`/object/${objectId}`);
                  }}
                />
              </>
            )}
          </div>
        </div>
      </DraggableModal>
    </main>
  );
};

export default Tiket;
