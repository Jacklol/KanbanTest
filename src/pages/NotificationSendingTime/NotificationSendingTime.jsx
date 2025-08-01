/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useState } from 'react';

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

  useState(() => {
    const fetchData = async () => {
      try {
        const response = await getNotificationsTime();
        if (response) {
          setTimeSettings({
            startTime: { hour: response.startTime },
            endTime: { hour: response.endTime },
            days: response.days,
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

  const updateTime = async value => {
    setTimeSettings(prevValue => ({ ...prevValue, ...value }));
    await updateNotificationsTime({
      ...timeSettings,
      ...value,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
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
          updateTime(
            id === 1 ? { ...timeSettings, startTime: value } : { ...timeSettings, endTime: value },
          )
        }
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
