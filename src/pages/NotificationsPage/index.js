import React, { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router';
import { SwiperSlide } from 'swiper/react';
import { addNotification, addNotificationEvent, getNotification } from '../../actions/notification';
import { Banner, FooterSlider, Header } from '../../components';
import { StateContext } from '../../components/state-provider';
import { px } from '../../constants/Px/index';
import {
  eventNameSelector,
  notificationEventsSelector,
  notificationSelector,
} from '../../selectors/notification';

export const NotificationsPage = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { showSearch, setShowSearch } = useContext(StateContext);
  const paymentMethodsRef = useRef(null);
  const events = useSelector(notificationEventsSelector);
  const notification = useSelector(notificationSelector);
  const eventName = useSelector(eventNameSelector);

  

  const [showAdd, setShowAdd] = useState(false);
  const [id, setId] = useState(1);
  const [eventId, setEventId] = useState(0);
  console.log('events');
  console.log(eventId);
  const [menuToggleOpen, setMenuToggleOpen] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  const handleChangeId = (id) => {
    setId(id);
  };

  const handleChangeEventId = (eventId) => {
    setEventId(eventId);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    dispatch(getNotification());
    // dispatch(addNotification());
    // dispatch(addNotificationEvent());
  }, []);

  

  return (
    <div className='global-container'>
      {!menuToggleOpen && <Banner />}

      <Header
        menuToggleOpen={menuToggleOpen}
        setMenuToggleOpen={setMenuToggleOpen}
        showFilter={showFilter}
        setShowFilter={setShowFilter}
        showSearch={showSearch}
        setShowSearch={setShowSearch}
        // toggleLockClass={toggleLockClass}
        showAdd={showAdd}
        setShowAdd={setShowAdd}
      />
      <main
        style={{
          padding: `${px(11)} ${px(0)} ${px(60)} ${px(15)}`,
        }}
      >
        <div
          style={{
            gap: px(10),
          }}
          className='flex '
        >
          <button
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className={`${id === 2 && 'opacity-50'} font-normal`}
            onClick={() => {
              handleChangeId(1);
            }}
          >
            Уведомления
          </button>
          <button
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className={`${id === 1 && 'opacity-50'} font-normal`}
            onClick={() => {
              handleChangeId(2);
            }}
          >
            Предложения
          </button>
        </div>

        <div
          style={{
            paddingTop: px(20),
            paddingBottom: px(22),
          }}
          ref={paymentMethodsRef}
        >
          <FooterSlider slidesPerView='auto' gap={10}>
            <SwiperSlide
              key={0}
              style={{
                width: px(60),
                height: px(38),
              }}
              onClick={() => handleChangeEventId(0)}
            >
              <div
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),

                  borderRadius: px(50),
                  height: px(38),
                  paddingLeft: px(15),
                }}
                className='flex items-center  border-[1px] border-solid border-[#000000] border-opacity-30 font-normal'
              >
                Все
              </div>
            </SwiperSlide>
            {eventName?.map((item) => (
              <SwiperSlide
                key={item?.id}
                style={{
                  width: px(153),
                  height: px(38),
                }}
                onClick={() => handleChangeEventId(item?.id)}
              >
                <div
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),

                    borderRadius: px(50),
                    height: px(38),
                    paddingLeft: px(15),
                  }}
                  className='flex items-center  border-[1px] border-solid border-[#000000] border-opacity-30 font-normal'
                >
                  {item?.name?.length > 8 ? `${item.name?.substring(0, 8)}...` : item?.name}
                </div>
              </SwiperSlide>
            ))}
          </FooterSlider>
        </div>
        {eventId === 0
          &&notification?.map((item) => (
              <div
                key={item?.id}
                style={{
                  paddingRight: px(15),
                }}
                className='flex'
              >
                <div
                  style={{
                    width: px(51),
                    paddingTop: px(5),
                    paddingBottom: px(14),
                  }}
                  className='flex flex-col justify-between'
                >
                  <div>
                    <p style={{ fontSize: px(15), lineHeight: px(20) }}>09:20</p>
                  </div>
                  <img
                    alt='avatar'
                    style={{
                      width: px(40),
                      height: px(40),
                      borderRadius: px(40),
                    }}
                    // src={`${process.env.REACT_APP_STATIC_URL}${profile?.profileImage?.url}`}
                  />
                </div>
                <div
                  style={{
                    paddingLeft: px(10),
                  }}
                  className='flex  flex-col flex-1 bg-[#F7F9FC] rounded-[10px]'
                >
                  <p>{item?.content}</p>
                </div>
              </div>
            ))}
      </main>
    </div>
  );
};
