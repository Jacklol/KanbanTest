/* eslint-disable unicorn/consistent-destructuring */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useEffect, useState } from 'react';

import { getNotificationsTime, updateNotificationsTime } from '@/api/notification';

import { DatePicker, Main, Switch } from '../../components';
import {
  NotificationSendingTimePageDataDays,
  timeDateSendingNotification,
} from '../../constants/Component';
import { px } from '../../constants/Px';

const dataTime = [
  { id: 1, title: 'Начало' },
  { id: 2, title: 'Окончание' },
];

export const NotificationSendingTime = () => {
  const defaultTime = `${new Date()?.getHours()}:00`;
  const [timeSettings, setTimeSettings] = useState({
    startTime: { hour: defaultTime },
    endTime: { hour: defaultTime },
    days: 'everyday',
  });

  useEffect(() => {
    const fetchData = async () => {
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
    fetchData();
  }, []);

  const { startTime, endTime, days } = timeSettings;

  const [show, setShow] = useState(false);
  const [id, setId] = useState(null);

  const openPicker = value => {
    setId(value);
    setShow(true);
  };

  const updateTime = async (value, withUpdate = true) => {
    const isNew24h =
      value.startTime?.hour === 'Круглосуточно' || value.endTime?.hour === 'Круглосуточно';
    const isCurrent24h =
      timeSettings.startTime?.hour === 'Круглосуточно' ||
      timeSettings.endTime?.hour === 'Круглосуточно';
    const { timeZone } = Intl.DateTimeFormat().resolvedOptions();

    if (isNew24h) {
      const updatedState = {
        ...timeSettings,
        ...value,
        startTime: { hour: 'Круглосуточно' },
        endTime: { hour: 'Круглосуточно' },
      };
      setTimeSettings(updatedState);
      if (withUpdate)
        await updateNotificationsTime({
          ...updatedState,
          startTime: { hour: '00:01' },
          endTime: { hour: '23:59' },
          timeZone,
        });

      return;
    }

    if (isCurrent24h) {
      const updatedState = {
        ...timeSettings,
        startTime: { hour: '9:00' },
        endTime: { hour: '23:00' },
        ...value,
      };
      setTimeSettings(updatedState);
      if (withUpdate)
        await updateNotificationsTime({
          ...updatedState,
          timeZone,
        });

      return;
    }

    const updatedState = { ...timeSettings, ...value };
    setTimeSettings(updatedState);
    if (withUpdate)
      await updateNotificationsTime({
        ...updatedState,
        timeZone,
      });
  };

  return (
    <Main title="Время рассылки">
      <DatePicker
        singleItem
        title="Время рассылки"
        setShow={setShow}
        show={show}
        data={timeDateSendingNotification}
        setPickerValue={value =>
          updateTime(id === 1 ? { startTime: value } : { endTime: value }, false)
        }
        onSubmit={value => updateTime(id === 1 ? { startTime: value } : { endTime: value })}
        pickerValue={id === 1 ? startTime : endTime}
        buttonTitle="Применить"
        isLine
      />
      <div
        className="flex-column flex "
        style={{
          paddingTop: px(33),
        }}
      >
        {Object.entries(NotificationSendingTimePageDataDays).map(([key, day], index) => (
          <div
            key={key}
            className="flex flex-row items-center justify-between"
            style={{
              paddingBottom: index === 2 ? px(22) : px(39),
            }}
          >
            <p
              className="font-normal"
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              {day}
            </p>
            <div
              style={{
                width: px(51),
                height: px(31),
              }}
            >
              <Switch
                toggle={days === key}
                setToggle={() => {
                  updateTime({ days: key });
                }}
              />
            </div>
          </div>
        ))}
        <div className="flex flex-row items-center justify-between">
          {dataTime.map(item => (
            <div key={item.id} className="flex-column flex">
              <p
                className="font-normal opacity-50"
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  paddingBottom: px(13),
                }}
              >
                {item.title}
              </p>
              <p
                onClick={() => {
                  openPicker(item.id === 1 ? 1 : 2);
                }}
                className="font-normal"
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  paddingBottom: px(5),
                }}
              >
                {item.id === 1 ? startTime.hour : endTime.hour}
              </p>
              <hr
                style={{
                  width: px(125),
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </Main>
  );
};
