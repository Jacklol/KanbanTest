import React, { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router';
// eslint-disable-next-line import/no-unresolved
import { SwiperSlide } from 'swiper/react';

import { getNotification } from '../../actions/notification';
import avatarPlaceholder from '../../assets/images/avatar-placeholder.png';
import user from '../../assets/images/jonnyDeph.jpg';
import { Banner, DateContainer, FooterSlider, HeaderWithSearch } from '../../components';
import { StateContext } from '../../components/state-provider';
import { getFormatDate, getFormatDateHours } from '../../constants/Function';
import { px } from '../../constants/Px/index';
import {
  eventDateSelector,
  eventNameSelector,
  notificationEventsSelector,
  notificationSelector,
  offersSelector,
} from '../../selectors/notification';

export const NotificationsPage = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { showSearch, setShowSearch } = useContext(StateContext);
  const paymentMethodsRef = useRef(null);
  const events = useSelector(notificationEventsSelector);
  const notification = useSelector(notificationSelector);
  const eventName = useSelector(eventNameSelector);
  const eventDate = useSelector(eventDateSelector);
  const offers = useSelector(offersSelector);
  const [searchReq, setSearchReq] = useState('');

  const [showAdd, setShowAdd] = useState(false);
  const [id, setId] = useState(1);
  const [eventId, setEventId] = useState(0);
  const [menuToggleOpen, setMenuToggleOpen] = useState(false);
  const [data, setData] = useState(notification);
  const [showFilter, setShowFilter] = useState(false);
  const handleClick = url => {
    fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log(data);
      })
      .catch(error => {
        console.error('There was a problem with the fetch operation:', error);
      });
  };
  const handleChangeId = id => {
    setId(id);
    setEventId(0);
  };

  const handleChangeEventId = eventId => {
    setEventId(eventId);
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    dispatch(getNotification());
  }, []);

  useEffect(() => {
    if (id === 1) {
      eventId === 0
        ? setData(notification)
        : setData(events?.(ev => ev?.eventName === eventId)[0].notifications);
    } else {
      setData(offers);
    }
  }, [eventId, events, id, notification, offers]);

  return (
    <div className="global-container">
      {!menuToggleOpen && <Banner />}

      <HeaderWithSearch
        menuToggleOpen={menuToggleOpen}
        setMenuToggleOpen={setMenuToggleOpen}
        showFilter={showFilter}
        setShowFilter={setShowFilter}
        showSearch={showSearch}
        setShowSearch={setShowSearch}
        showAdd={showAdd}
        setShowAdd={setShowAdd}
        setSearchReq={setSearchReq}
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
          className="flex "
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
          <FooterSlider slidesPerView="auto" gap={10}>
            <SwiperSlide
              key={0}
              style={{
                width: px(64),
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
                className="flex cursor-pointer  items-center border-[1px] border-solid border-[#000000] border-opacity-30 font-normal"
              >
                Все
              </div>
            </SwiperSlide>
            {eventName?.map((item, index) => (
              <SwiperSlide
                key={item?.id}
                style={{
                  width: px(153),
                  height: px(38),
                  color: eventId === item ? '#FFFFFF' : '#000000',
                  background: eventId === item ? '#000000' : '#FFFFFF',
                  borderRadius: px(50),
                  cursor: 'pointer',
                }}
                onClick={() => {
                  handleChangeEventId(item);
                }}
              >
                <div
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),

                    borderRadius: px(50),
                    height: px(38),
                    paddingLeft: px(15),
                  }}
                  className="cursor-pointers flex items-center border-[1px] border-solid border-[#000000] border-opacity-30 font-normal"
                >
                  {item?.length > 8 ? `${item.slice(0, 8)}...` : item}
                </div>
              </SwiperSlide>
            ))}
          </FooterSlider>
        </div>
        <div
          style={{
            position: 'relative',
          }}
        >
          <div className="relative flex flex-col gap-[10px]">
            {data?.length ? (
              eventDate.map(itemDate => (
                <div
                  style={{
                    position: 'relative',
                  }}
                >
                  {data
                    ?.filter(item => item?.content.toLowerCase().includes(searchReq.toLowerCase()))
                    ?.filter(item => getFormatDate(item?.createdAt, true).trim() === itemDate)
                    .length > 0 ? (
                    <>
                      <DateContainer itemDate={itemDate} />
                      <div className="relative flex flex-col gap-[10px] ">
                        {data
                          ?.filter(item =>
                            item?.content.toLowerCase().includes(searchReq.toLowerCase()),
                          )
                          ?.filter(item => getFormatDate(item?.createdAt, true).trim() === itemDate)
                          ?.map(item => (
                            <div
                              key={item?.id}
                              style={{
                                paddingRight: px(15),
                                paddingLeft: px(15),
                              }}
                              className="flex "
                            >
                              <div
                                style={{
                                  width: px(51),
                                  paddingTop: px(5),
                                  paddingBottom: px(14),
                                }}
                                className="flex flex-col justify-between "
                              >
                                <div >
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
                                <div
                                  className=" rounded-[100px]"
                                  style={{ width: px(40), height: px(40) }}
                                >
                                  {item?.notificationAvatar ? (
                                    <img
                                      alt="avatar"
                                      style={{
                                        width: px(40),
                                        height: px(40),
                                        borderRadius: px(40),
                                      }}
                                      src={`${process.env.REACT_APP_STATIC_URL}${item?.notificationAvatar}`}
                                    />
                                  ) : (
                                    <img
                                      alt="avatar"
                                      style={{
                                        width: px(40),
                                        height: px(40),
                                        borderRadius: px(40),
                                      }}
                                      src={avatarPlaceholder}
                                    />
                                  )}
                                </div>
                              </div>
                              <div
                                style={{
                                  paddingLeft: px(10),
                                  width:px(200),

                                }}
                                className="flex  flex-1 flex-col rounded-[10px] h-auto bg-[#F7F9FC]"
                              >
                                <p className='break-words' >
                                  {item?.body?.message} {item?.body?.name}. Для подтверждения нажмите:&nbsp;
                                  <span
                                    aria-hidden
                                    className="cursor-pointer text-[#0A84FE] underline"
                                    onClick={() => {
                                      handleClick(item?.additionalLink);
                                    }}
                                  >
                                    Ок
                                  </span>
                                </p>
                              </div>
                            </div>
                          ))}
                      </div>
                    </>
                  ) : (
                    <div>
                      <p
                        style={{
                          fontSize: px(20),
                          lineHeight: px(26),
                        }}
                        className="whitespace-pre-wrap text-center font-normal opacity-50"
                      >
                        {`По вашему запросу ничего\nне найдено`}
                      </p>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div>
                <p
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),
                  }}
                  className="whitespace-pre-wrap text-center font-normal opacity-50"
                >
                  {`По вашему запросу ничего\nне найдено`}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
