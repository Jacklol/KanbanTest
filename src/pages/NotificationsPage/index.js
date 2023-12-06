import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FooterSlider, Main } from '../../components';
import { px } from '../../constants/Px/index';
import { addNotification, addNotificationEvent, getNotification } from '../../actions/notification';
import {
  notificationEventSelector,
  notificationEventsSelector,
  notificationSelector,
} from '../../selectors/notification';
import { SwiperSlide } from 'swiper/react';
import { cardTypesPageCardData } from '../../constants/Component';

export const NotificationsPage = () => {
  const dispatch = useDispatch();
  const notification = useSelector(notificationSelector);
  const notificationEvent = useSelector(notificationEventsSelector);
  console.log(notificationEvent);
  console.log('notification', notification);

  console.log('test', notification?.event);

  useEffect(() => {
    dispatch(getNotification());
    // dispatch(addNotification());
    // dispatch(addNotificationEvent());
  }, []);

  return (
    <Main title={`Финансы`} light>
      <FooterSlider slidesPerView={2} gap={20} cards>
        <SwiperSlide key={21} className='swiper-slide'>
          <div
            style={{
              width: px(64),
              height: px(38),
            }}
          >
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
        </SwiperSlide>
        {cardTypesPageCardData.map((item, index) => (
          <SwiperSlide key={item?.id} className='swiper-slide'>
            <div
              style={{
                width: px(153),
                height: px(100),
              }}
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
        <div className='flex flex-1 bg-[#F7F9FC] rounded-[10px]'>
          <p>
            Поздравляю! Теперь я часть большого сообщества БРОНИРУЙ и ИГРАЙ. Вместе мы создаем
            будущее. Как насчет ответить мне в этом чате
          </p>
        </div>
      </div>
    </Main>
  );
};
