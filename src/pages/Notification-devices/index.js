/* eslint-disable react/no-array-index-key */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/react-in-jsx-scope */
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { disablePushNotifications, enablePushNotifications } from '@/api/notification';
import { authActiveType } from '@/selectors/auth';
import { profileByIdSelector, profileSelector } from '@/selectors/profile';

import { Main } from '../../components';
import { Switch } from '../../components/switch';
import { px } from '../../constants/Px';

export const NotificationDevices = () => {
  const navigate = useNavigate();
  const activeType = useSelector(authActiveType);

  const profile = useSelector(
    activeType === 'administeredProfile' ? profileByIdSelector : profileSelector,
  );
  const [pushNotificationToggle, setPushNotificationToggle] = useState(profile?.pushEnabled);
  const [notificationToggle, setNotificationToggle] = useState(false);

  const togglePushNotifications = async () => {
    // Check and request browser notification permission if needed
    if (Notification && Notification.permission === 'default') {
      try {
        const permission = await Notification.requestPermission();
        if (permission !== 'granted') {
          console.warn('Push notifications permission was not granted.');
          return;
        }
      } catch (error) {
        console.error('Error requesting push notification permission:', error);
        return;
      }
    }
    if (pushNotificationToggle) {
      setPushNotificationToggle(false);
      try {
        await disablePushNotifications();
      } catch (error) {
        console.error('Error disabling push notifications:', error);
        setPushNotificationToggle(true);
      }
    } else {
      setPushNotificationToggle(true);
      try {
        await enablePushNotifications();
      } catch (error) {
        console.error('Error enabling push notifications:', error);
        setPushNotificationToggle(false);
      }
    }
  };

  const navigateTo = link => {
    navigate(link);
  };
  const data = [
    {
      id: 1,
      title: 'Push-уведомления',
      subTitle: 'Уведомления от нас',
      switch: true,
      bottom: px(24),
    },
    {
      id: 2,
      title: 'Куда присылать push',
      subTitle: 'Iphone',
      switch: false,
      bottom: px(24),
      link: '/notification-devices-list',
    },
    {
      id: 3,
      title: 'Время рассылки',
      subTitle: 'Ежедневно с 9:00 по 23:00',
      switch: false,
      bottom: px(14),
      link: '/notification-sending-time',
    },
    // {
    //   id: 4,
    //   title: 'Раздел уведомлений',
    //   subTitle: 'Просмотр уведомлений до авторизации',
    //   switch: true,
    //   bottom: px(14),
    // },
    // {
    //   id: 5,
    //   title: 'Push-коды',
    //   subTitle: 'Iphone',
    //   switch: false,
    //   bottom: px(0),
    //   link: '/notification-push-codes',
    // },
  ];

  return (
    <Main title="Уведомления" light>
      <div
        style={{
          marginTop: px(25),
        }}
      >
        {data.map((item, index) => (
          <div
            key={index}
            className="flex flex-row items-center justify-between"
            style={{
              marginBottom: item.bottom,
            }}
            onClick={() => navigateTo(item.link)}
          >
            <div>
              <p
                className="font-normal "
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
              >
                {item.title}
              </p>
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                }}
                className="font-normal "
              >
                {item.subTitle}
              </p>
            </div>
            {item.switch && (
              <div>
                <Switch
                  toggle={
                    item?.id === 1 ? pushNotificationToggle : item?.id === 4 && notificationToggle
                  }
                  setToggle={
                    item?.id === 1
                      ? togglePushNotifications
                      : item?.id === 4 && setNotificationToggle
                  }
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </Main>
  );
};
