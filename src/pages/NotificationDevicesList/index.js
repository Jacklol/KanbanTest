/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/react-in-jsx-scope */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  disableDevicePushNotifications,
  enableDevicePushNotifications,
  getNotificationsDevices,
} from '@/api/notification';

import { Main } from '../../components';
import { Switch } from '../../components/switch';
import { px } from '../../constants/Px';

export const NotificationDevicesList = () => {
  const [currentEndpoint, setCurrentEndpoint] = useState(null);
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const reg = await navigator.serviceWorker.ready;
        const sub = await reg.pushManager.getSubscription();
        setCurrentEndpoint(sub?.endpoint || null);

        const devs = await getNotificationsDevices();
        setDevices(devs?.data || []);
      } catch (error) {
        console.error('Ошибка получения устройств или подписки', error);
      }
    };
    fetchData();
  }, []);

  const toggleDevice = async device => {
    try {
      if (device.pushEnabled) {
        await disableDevicePushNotifications({
          endpoint: device.endpoint,
        });
        setDevices(prevDevices =>
          prevDevices.map(d => (d.endpoint === device.endpoint ? { ...d, pushEnabled: false } : d)),
        );
      } else {
        await enableDevicePushNotifications({
          endpoint: device.endpoint,
        });
        setDevices(prevDevices =>
          prevDevices.map(d => (d.endpoint === device.endpoint ? { ...d, pushEnabled: true } : d)),
        );
      }
    } catch (error) {
      console.error('Ошибка переключения устройства', error);
    }
  };

  return (
    <Main title="Список устройств ">
      <div className="flex-column flex ">
        <p
          className="font-normal"
          style={{
            fontSize: px(15),
            lineHeight: px(20),
            paddingBottom: px(65),
          }}
        >
          Уведомления о бронировании, платежах и других операций
        </p>
        <div>
          <div className="flex-column flex ">
            <div
              className="flex flex-row items-center justify-between"
              style={{
                paddingBottom: px(36),
              }}
            >
              <h1
                className="font-normal"
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  paddingRight: px(111),
                }}
              >
                Устройства
              </h1>
              <Link to="#">
                <p
                  className="font-normal text-[#0A84FE]"
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                >
                  Изменить
                </p>
              </Link>
            </div>
            {devices?.length > 0 ? (
              devices?.map(device => (
                <div className="flex flex-row items-center justify-between" key={device.id}>
                  <div className="flex-column flex">
                    <p
                      className="font-normal"
                      style={{
                        fontSize: px(20),
                        lineHeight: px(26),
                      }}
                    >
                      {device.device}
                    </p>
                    {device.endpoint === currentEndpoint && (
                      <p
                        className="font-normal"
                        style={{
                          fontSize: px(15),
                          lineHeight: px(20),
                        }}
                      >
                        Текущее
                      </p>
                    )}
                  </div>
                  <div
                    style={{
                      width: px(51),
                      height: px(31),
                    }}
                  >
                    <Switch
                      toggle={device.pushEnabled}
                      setToggle={() => {
                        toggleDevice(device);
                      }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <div>
                У вас нет устройств с включенными уведомления. <br />
                Включите уведомления в настройках браузера.
              </div>
            )}
          </div>
        </div>
      </div>
    </Main>
  );
};
