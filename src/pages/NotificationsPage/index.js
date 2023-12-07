import React, { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Banner, FooterSlider, Header, Main } from '../../components';
import { px } from '../../constants/Px/index';
import { addNotification, addNotificationEvent, getNotification } from '../../actions/notification';
import {
  notificationEventSelector,
  notificationEventsSelector,
  notificationSelector,
} from '../../selectors/notification';
import { SwiperSlide } from 'swiper/react';
import { cardTypesPageCardData } from '../../constants/Component';
import { StateContext } from '../../components/state-provider';
import { useLocation } from 'react-router';

export const NotificationsPage = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { showSearch, setShowSearch } = useContext(StateContext);


  const [showAdd, setShowAdd] = useState(false);

  const [menuToggleOpen, setMenuToggleOpen] = useState(false);
  const [showFilter, setShowFilter] = useState(false);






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
      <p>Tets</p>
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
      <main>
        <FooterSlider  slidesPerView={3} gap={10} cards>
          {/* <SwiperSlide
            style={{
              width: px(64),
              height: px(38),
            }}
            key={21}
            className='swiper-slide'
          >
            <div>
              <p
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
                className='font-normal opacity-50'
              >
                Все
              </p>
            </div>
          </SwiperSlide> */}
          {cardTypesPageCardData.map((item, index) => (
            <SwiperSlide key={item?.id} className='swiper-slide'>
              <div
                style={{
                  width: px(153),
                  height: px(38),
                  borderRadius: px(50),
                  paddingLeft: px(15),
                  paddingTop: px(12),
                  paddingBottom: px(6),
                }}
                className='flexborder-solid border-[1px] border-black opacity-30'
              >
                {index + 1}
              </div>
            </SwiperSlide>
          ))}
        </FooterSlider>
        <div className='flex'>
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
            {/* <img
              alt='avatar'
              style={{
                width: px(40),
                height: px(40),
                borderRadius: px(40),
              }}
              // src={`${process.env.REACT_APP_STATIC_URL}${profile?.profileImage?.url}`}
            /> */}
          </div>
          <div className='flex  flex-col flex-1 bg-[#F7F9FC] rounded-[10px]'>
          <p>
              Поздравляю! Теперь я часть большого сообщества БРОНИРУЙ и ИГРАЙ. Вместе мы создаем
              будущее. Как насчет ответить мне в этом чате
            </p>        <p>
              Поздравляю! Теперь я часть большого сообщества БРОНИРУЙ и ИГРАЙ. Вместе мы создаем
              будущее. Как насчет ответить мне в этом чате
            </p>        <p>
              Поздравляю! Теперь я часть большого сообщества БРОНИРУЙ и ИГРАЙ. Вместе мы создаем
              будущее. Как насчет ответить мне в этом чате
            </p>        <p>
              Поздравляю! Теперь я часть большого сообщества БРОНИРУЙ и ИГРАЙ. Вместе мы создаем
              будущее. Как насчет ответить мне в этом чате
            </p>
           
          </div>
        </div>
      </main>
    </div>
  );
};
