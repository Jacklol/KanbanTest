import React, { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router';
import { SwiperSlide } from 'swiper/react';
import { addNotification, addNotificationEvent, getNotification } from '../../actions/notification';
import { Banner, FooterSlider, Header, HeaderWithSearch } from '../../components';
import { StateContext } from '../../components/state-provider';
import { px } from '../../constants/Px/index';
import {
  eventNameSelector,
  notificationEventsSelector,
  notificationSelector,
  offersSelector,
} from '../../selectors/notification';
import user from '../../assets/images/jonnyDeph.jpg';
import { getFormatDateHours } from '../../constants/Function';

export const NotificationsPage = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { showSearch, setShowSearch } = useContext(StateContext);
  const paymentMethodsRef = useRef(null);
  const events = useSelector(notificationEventsSelector);
  const notification = useSelector(notificationSelector);
  console.log('notification массив всех сообщений')
  const eventName = useSelector(eventNameSelector);
  const offers = useSelector(offersSelector);

  const [showAdd, setShowAdd] = useState(false);
  const [id, setId] = useState(1);
  const [eventId, setEventId] = useState(0);
  const [menuToggleOpen, setMenuToggleOpen] = useState(false);
  const [data, setData] = useState(notification);
  const [showFilter, setShowFilter] = useState(false);

  const handleChangeId = (id) => {
    setId(id);
    setEventId(0);
  };

  const handleChangeEventId = (eventId) => {
    setEventId(eventId);
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    dispatch(getNotification());
    if (data?.length < 50) {
      dispatch(addNotification());
      dispatch(addNotificationEvent());
    }
  }, []);

  useEffect(() => {
    if (id === 1) {
      if (events?.length) {
        eventId === 0 ? setData(notification) : setData(events?.[eventId]?.notifications);
      }
    } else {
      setData(offers);
    }
  }, [eventId, events, id, notification, offers]);

  return (
    <div className='global-container'>
      {!menuToggleOpen && <Banner />}

      <HeaderWithSearch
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
          padding: `${px(11)} ${px(0)} ${px(60)} ${px(0)}`,
        }}
      >
        <div
          style={{
            gap: px(10),
            paddingLeft: px(15),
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
            paddingLeft: px(15),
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
                  color: eventId === 0 && '#FFFFFF',
                  background: eventId === 0 && '#000000',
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
                  color: eventId === item?.id && '#FFFFFF',
                  background: eventId === item?.id && '#000000',
                  borderRadius: px(50),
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
        <div
          style={{
            gap: px(10),
          }}
          className='flex flex-col'
        >
          {!!data?.length ? (
            data?.map((item) => (
              <div
                key={item?.id}
                style={{
                  paddingRight: px(15),
                  paddingLeft: px(15),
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
                    <p
                      style={{
                        fontSize: px(15),
                        lineHeight: px(20),
                        color: item?.isRead ? '#000000' : '#FF0A0A',
                      }}
                    >
                      {getFormatDateHours(item?.createdAt)}
                    </p>
                  </div>
                  <img
                    alt='avatar'
                    style={{
                      width: px(40),
                      height: px(40),
                      borderRadius: px(40),
                    }}
                    src={user}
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
            ))
          ) : (
            <div>
              <p
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
                className='font-normal opacity-50 whitespace-pre-wrap text-center'
              >
                {`По вашему запросу ничего\nне найдено`}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

