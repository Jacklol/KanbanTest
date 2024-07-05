import banner from '@assets/images/banner.jpg';
import { px } from '@utils';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import QRCode from 'react-qr-code';
import { useDispatch } from 'react-redux';
import { useLocation, useMatch, useNavigate } from 'react-router';

import { getProfile } from '../../../actions/profile';
import { ClosePopupLine } from '../../../assets/svgs/close-popup-line';
import { TypesIcon } from '../../../types/TypesIcon';
import { LogoIcon } from '../../icons';
import { CircleButton, Icon, ScrollButtonsContainer } from '../../shared';
import { DraggableModal } from '../../shared/modal';
import { useBooking } from '../hooks';

export const Tiket = () => {
  const [isUserOwnerObject, setIsUserOwnerObject] = useState(null);
  const dispatch = useDispatch();
  const [user, setUser] = useState(null);
  const [objectId, setObjectId] = useState(null);
  const [ticketId, setTicketId] = useState(null);
  const navigate = useNavigate();
  const match = useMatch(`/booking/:id/ticket/:ticketId`);
  console.log('text', match);

  // useEffect(() => {
  //   setObjectId(match.id);
  //   setTicketId(match.ticketId);
  // }, [match]);

  useLayoutEffect(() => {
    dispatch(getProfile()).then(res => setUser(res.payload.data));
    setObjectId(match.params.id);
    setTicketId(match.params.ticketId);
    setIsUserOwnerObject(false);
    // TODO: get object from serer
    // setIsUserOwnerObject(object?.createdById === user?.id);
    // TODO: remove test data
  }, [match]);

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

  return (
    <main>
      <DraggableModal
        isShowClosePopupLine
        onClose={() => {
          navigate(`/object/${objectId}`);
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
              paddingTop: px(14),
              paddingRight: px(15),
              paddingLeft: px(15),
              height: px(66),
              marginBottom: px(29),
            }}
          >
            <button
              className="opacity-50"
              type="button"
              onClick={() => {
                // TODO: move to ???
              }}
            >
              <Icon
                type={TypesIcon.BOOKINGICON}
                viewBox="0 0 29.01 33.31"
                width={px(29.01)}
                height={px(33.31)}
              />
            </button>
            <div className="flex items-end opacity-50">
              <h4
                className="font-light"
                style={{
                  color: 'white',
                  fontSize: px(32),
                  zIndex: 1,
                }}
              >
                Билет
              </h4>
            </div>
            <button
              type="button"
              className="opacity-50"
              onClick={() => {
                // TODO: move to ???
              }}
            >
              <Icon
                type={TypesIcon.LISTBOOKINGICON}
                viewBox="0 0 30 30"
                width={px(30)}
                height={px(30)}
              />
            </button>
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
                className="flex items-center justify-center shadow-md"
                style={{
                  width: px(45),
                  height: px(45),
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
                  className="font-light"
                  style={{
                    fontSize: px(10),
                    lineHeight: px(12),
                  }}
                >
                  НОМЕР БРОНИ
                </p>
                <p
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
                width: px(290),
                height: px(85),
                backgroundImage: `url(${banner})`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: '100%',
                marginBottom: px(14),
              }}
            />
            <div className="flex justify-center">
              {isUserOwnerObject && (
                <div>
                  {/* TODO: get data from server about confirm or accept */}
                  {true && (
                    <div
                      className="flex items-center justify-center shadow-md"
                      style={{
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
                  {/* TODO: get data from server about confirm or accept */}
                  {false && (
                    <div
                      className="flex flex-col items-center justify-center shadow-md"
                      style={{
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
                        ОТМЕНА ИЛИ ОТКАЗ В ЗАЕЗДЕ
                      </p>
                    </div>
                  )}
                </div>
              )}
              {!isUserOwnerObject && (
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: px(118),
                    height: px(118),
                    padding: px(5),
                    backgroundColor: ticketId ? 'white' : 'none',
                  }}
                >
                  <QRCode
                    value={`${import.meta.env.VITE_REACT_APP_STATIC_URL}/booking/${objectId}/ticket/${ticketId}`}
                  />
                </div>
              )}
            </div>
          </div>
          <ScrollButtonsContainer>
            {isUserOwnerObject && (
              <CircleButton
                icon={{
                  type: TypesIcon.INFO,
                  viewBox: '0 0 16 50',
                  width: px(16),
                  height: px(50),
                }}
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
          </ScrollButtonsContainer>
        </div>
      </DraggableModal>
    </main>
  );
};

export default Tiket;
