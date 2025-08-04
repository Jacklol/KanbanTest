/* eslint-disable react/no-array-index-key */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/react-in-jsx-scope */
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import {
  disablePushNotifications,
  enablePushNotifications,
  getNotificationsDevices,
  getNotificationsTime,
} from '@/api/notification';
import { NotificationSendingTimePageDataDays } from '@/constants/Component';
import { authActiveType } from '@/selectors/auth';
import { profileByIdSelector, profileSelector } from '@/selectors/profile';

import { Main } from '../../components';
import { Switch } from '../../components/switch';
import { px } from '../../constants/Px';

export const NotificationDevices = () => {
  const navigate = useNavigate();
  const activeType = useSelector(authActiveType);
  const [currentDevice, setCurrentDevice] = useState('');

  const defaultTime = `${new Date()?.getHours()}:00`;
  const [timeSettings, setTimeSettings] = useState({
    startTime: { hour: defaultTime },
    endTime: { hour: defaultTime },
    days: 'everyday',
  });

  useEffect(() => {}, []);

  useEffect(() => {
    const fetchDevice = async () => {
      try {
        const reg = await navigator.serviceWorker.ready;
        const sub = await reg.pushManager.getSubscription();
        const devs = await getNotificationsDevices();

        setCurrentDevice(
          devs?.data.find(device => device.endpoint === sub?.endpoint)?.device || [],
        );
      } catch (error) {
        console.error('Ошибка получения устройств или подписки', error);
      }
    };

    const fetchTime = async () => {
      try {
        const res = await getNotificationsTime();
        console.log('response', res);

        if (res?.data) {
          setTimeSettings({
            startTime: { hour: res?.data.startTime },
            endTime: { hour: res?.data.endTime },
            days: res?.data.days,
          });
        }
      } catch (error) {
        console.error('Ошибка получения времени рассылки', error);
      }
    };

    fetchTime();

    fetchDevice();
  }, []);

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
      subTitle: currentDevice,
      switch: false,
      bottom: px(24),
      link: '/notification-devices-list',
    },
    {
      id: 3,
      title: 'Время рассылки',
      subTitle: `${NotificationSendingTimePageDataDays[timeSettings?.days]} с ${timeSettings?.startTime?.hour} по ${timeSettings?.endTime?.hour}`,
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
