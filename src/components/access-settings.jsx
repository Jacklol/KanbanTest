import React, { useEffect, useState } from 'react';

import {
  blockTheAccountPageTimeData,
  getDaysInMonth,
  selectionsDate,
  timeDate,
} from '../constants/Component';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { AccessSettingsTime } from './access-settings-time';
import { Checkbox } from './checkbox';
import { Sector } from './sector';
import { Switch } from './switch';

const sectorModal = [
  {
    id: 100,
    price: '12470',
    type: TypesIcon.SECTOR,
    sectorNumber: 1,
    discount: 40,
  },
  {
    id: 101,
    price: '12470',
    type: TypesIcon.SECTOR,
    sectorNumber: 2,
  },
  {
    id: 102,
    price: '10650',
    type: TypesIcon.BUILDING,
    sectorNumber: 3,
  },
];

export const AccessSettings = ({ data, sectors }) => {
  const date = new Date();
  const hour = date?.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();
  const [monday, setMonday] = useState();
  const [tuesday, setTuesday] = useState();
  const [wednesday, setWednesday] = useState();
  const [thursday, setThursday] = useState();
  const [friday, setFriday] = useState();
  const [saturday, setSaturday] = useState();
  const [sunday, setSunday] = useState();
  const [hide, setHide] = useState(true);
  const [openToggle, setOpenToggle] = useState(false);
  const [blockToggle, setBlockToggle] = useState(false);
  const [leaveToggle, setLeaveToggle] = useState(false);
  const [id, setId] = useState();
  const [show, setShow] = useState(false);
  const [time, setTime] = useState({
    hour: `${hour}:00` || '1',
  });
  const [startDate, setStartDate] = useState({
    day: `${currentDay}` || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: `${currentYear}` || '2023',
  });

  const [endTime, setEndTime] = useState({
    hour: `${hour}:00` || '1',
  });
  const [endDate, setEndDate] = useState({
    day: `${currentDay}` || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: `${currentYear}` || '2023',
  });

  const [timeBlock, setTimeBlock] = useState({
    hour: `${hour}:00` || '1',
  });
  const [startDateBlock, setStartDateBlock] = useState({
    day: `${currentDay}` || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: `${currentYear}` || '2023',
  });

  const [endTimeBlock, setEndTimeBlock] = useState({
    hour: `${hour}:00` || '1',
  });
  const [endDateBlock, setEndDateBlock] = useState({
    day: `${currentDay}` || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: `${currentYear}` || '2023',
  });

  const openPicker = value => {
    setId(value);
    setShow(true);
  };

  /* useEffect(() => {
    return () => console.log(time, timeBlock, wednesday)
  }) */
  console.log(sectors);

  return (
    <section className="container">
      <div>
        <p style={{ fontSize: px(32), lineHeight: px(32), marginBottom: px(10) }}>
          {data?.groupNumber}
        </p>
      </div>
      <div className="flex flex-wrap" style={{ gap: px(10), marginBottom: px(19) }}>
        {sectors?.map(item => (
          <Sector
            key={item?.id}
            sectorNumber={item?.sectorNumber}
            discount={item?.discount}
            type={item?.type}
            price={item?.price}
          />
        ))}
      </div>
      <div>
        <div className="flex items-center justify-between">
          <p style={{ fontSize: px(32), lineHeight: px(32) }}>Допуск</p>
          <div>
            <button
              type="button"
              className="font-normal"
              onClick={() => setHide(!hide)}
              style={{
                fontSize: px(15),
                lineHeight: px(20),
                color: '#0A84FE',
              }}
            >
              {hide ? 'показать' : 'скрыть'}
            </button>
          </div>
        </div>
        <p
          style={{ width: px(260), fontSize: px(15), lineHeight: px(20), marginBottom: px(19) }}
          className="font-normal"
        >
          Выберите периоды. Установите права и условия:
        </p>

        {!hide && (
          <div>
            <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
              Период
            </p>
            <p
              style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(4) }}
              className="font-normal"
            >
              Указать время действия
            </p>

            <div className="flex items-end justify-between" style={{ marginBottom: px(28) }}>
              <p
                style={{ fontSize: px(15), lineHeight: px(20), opacity: 0.5 }}
                className="font-normal"
              >
                День недели
              </p>
              <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
                Будни
              </p>
            </div>
            <div
              className="flex"
              style={{
                gap: px(10),
                marginBottom: px(31),
                paddingLeft: px(6.5),
                paddingRight: px(6.5),
              }}
            >
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
                <div>
                  <Checkbox
                    checked={monday === 'workday'}
                    onChange={() => setMonday('workday')}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>в</p>
                <div>
                  <Checkbox
                    checked={tuesday === 'workday'}
                    onChange={() => setTuesday('workday')}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>с</p>
                <div>
                  <Checkbox
                    checked={wednesday === 'workday'}
                    onChange={() => setWednesday('workday')}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>ч</p>
                <div>
                  <Checkbox
                    checked={thursday === 'workday'}
                    onChange={() => setThursday('workday')}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
                <div>
                  <Checkbox
                    checked={friday === 'workday'}
                    onChange={() => setFriday('workday')}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }} className="font-normal">
                  с
                </p>
                <div>
                  <Checkbox
                    checked={saturday === 'workday'}
                    onChange={() => setSaturday('workday')}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }} className="font-normal">
                  в
                </p>
                <div>
                  <Checkbox
                    checked={sunday === 'workday'}
                    onChange={() => setSunday('workday')}
                    margin="0"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-end justify-between" style={{ marginBottom: px(28) }}>
              <p
                style={{ fontSize: px(15), lineHeight: px(20), opacity: 0.5 }}
                className="font-normal"
              >
                День недели
              </p>
              <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
                Выходные
              </p>
            </div>
            <div
              className="flex"
              style={{
                gap: px(10),
                marginBottom: px(39),
                paddingLeft: px(6.5),
                paddingRight: px(6.5),
              }}
            >
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
                <div>
                  <Checkbox
                    checked={monday === 'weekday'}
                    onChange={() => setMonday('weekday')}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>в</p>
                <div>
                  <Checkbox
                    checked={tuesday === 'weekday'}
                    onChange={() => setTuesday('weekday')}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>с</p>
                <div>
                  <Checkbox
                    checked={wednesday === 'weekday'}
                    onChange={() => setWednesday('weekday')}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>ч</p>
                <div>
                  <Checkbox
                    checked={thursday === 'weekday'}
                    onChange={() => setThursday('weekday')}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
                <div>
                  <Checkbox
                    checked={friday === 'weekday'}
                    onChange={() => setFriday('weekday')}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }} className="font-normal">
                  с
                </p>
                <div>
                  <Checkbox
                    checked={saturday === 'weekday'}
                    onChange={() => setSaturday('weekday')}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }} className="font-normal">
                  в
                </p>
                <div>
                  <Checkbox
                    checked={sunday === 'weekday'}
                    onChange={() => setSunday('weekday')}
                    margin="0"
                  />
                </div>
              </div>
            </div>

            <div style={{ marginBottom: px(37) }}>
              <p
                style={{ fontSize: px(20), lineHeight: px(27), marginBottom: px(20) }}
                className="font-normal"
              >
                Оплата при заезде
              </p>
              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Банковские карты
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox className="search-menu-filter-block-checkbox" />
                </div>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Денежные переводы
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox className="search-menu-filter-block-checkbox" />
                </div>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Наличные
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox className="search-menu-filter-block-checkbox" />
                </div>
              </div>
            </div>

            <div style={{ marginBottom: px(39) }}>
              <p
                style={{ fontSize: px(20), lineHeight: px(27), marginBottom: px(20) }}
                className="font-normal"
              >
                Предоплата
              </p>
              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Размер аванса (не &#60; комиссии)
                </p>
                <p
                  style={{ fontSize: px(20), lineHeight: px(20) }}
                  className="font-normal text-[#FF0A0A]"
                >
                  20 %
                </p>
              </div>
            </div>

            <div style={{ marginBottom: px(39) }}>
              <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
                Возврат денег
              </p>
              <p
                style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(20) }}
                className="font-normal"
              >
                При бронировании. Указать период
              </p>
              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  100 % возврат за (часов)
                </p>
                <p
                  style={{ fontSize: px(20), lineHeight: px(20) }}
                  className="font-normal text-[#39CA24]"
                >
                  120
                </p>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  75 % возврат в период (часов)
                </p>
                <p
                  style={{ fontSize: px(20), lineHeight: px(20) }}
                  className="font-normal text-[#39CA24]"
                >
                  120-72
                </p>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  50 % возврат за (часов)
                </p>
                <p
                  style={{ fontSize: px(20), lineHeight: px(20) }}
                  className="font-normal text-[#FF0A0A]"
                >
                  48
                </p>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  0 % возврат за менее (часов)
                </p>
                <p
                  style={{ fontSize: px(20), lineHeight: px(20) }}
                  className="font-normal text-[#FF0A0A]"
                >
                  24
                </p>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  100 % при отказе в заезде
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox className="search-menu-filter-block-checkbox" green />
                </div>
              </div>
            </div>

            <div style={{ marginBottom: px(39) }}>
              <p
                style={{ fontSize: px(20), lineHeight: px(27), marginBottom: px(20) }}
                className="font-normal"
              >
                Скидки при бронировании
              </p>
              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Клубные карты
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox className="search-menu-filter-block-checkbox" />
                </div>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Подарочные сертификаты
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox className="search-menu-filter-block-checkbox" />
                </div>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Промокоды
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox className="search-menu-filter-block-checkbox" />
                </div>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Купоны
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox className="search-menu-filter-block-checkbox" />
                </div>
              </div>
            </div>

            <div style={{ marginBottom: px(39) }}>
              <p
                style={{ fontSize: px(20), lineHeight: px(27), marginBottom: px(20) }}
                className="font-normal"
              >
                Бронирование при наличии
              </p>
              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Клубная карта
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox className="search-menu-filter-block-checkbox" />
                </div>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Рекомендации
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox className="search-menu-filter-block-checkbox" />
                </div>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Спортивная команда
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox className="search-menu-filter-block-checkbox" />
                </div>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Спортивный клуб
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox className="search-menu-filter-block-checkbox" />
                </div>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Книжка спортсмена
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox className="search-menu-filter-block-checkbox" />
                </div>
              </div>
            </div>

            <AccessSettingsTime
              title="Открыть для бронирования"
              subTitle="Меняйте период в зависимости от задач, условий, погоды и сезона:"
              description="Открыть"
              time={time}
              setTime={setTime}
              startDate={startDate}
              setStartDate={setStartDate}
              endTime={endTime}
              setEndTime={setEndTime}
              endDate={endDate}
              setEndDate={setEndDate}
              openToggle={openToggle}
              setOpenToggle={setOpenToggle}
            />

            <AccessSettingsTime
              title="Заблокировать временно"
              subTitle="Вы можете временно заблокировать просмотр и бронирование, в связи с возникшими обстоятельствами"
              description="Заблокировать"
              time={timeBlock}
              setTime={setTimeBlock}
              startDate={startDateBlock}
              setStartDate={setStartDateBlock}
              endTime={endTimeBlock}
              setEndTime={setEndTimeBlock}
              endDate={endDateBlock}
              setEndDate={setEndDateBlock}
              openToggle={blockToggle}
              setOpenToggle={setBlockToggle}
            />

            <div style={{ marginBottom: px(19) }}>
              <p style={{ fontSize: px(32), lineHeight: px(32) }}>Льготный</p>
              <p style={{ fontSize: px(32), lineHeight: px(32) }}>период на выезд</p>
              <p
                style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(19) }}
                className="font-normal"
              >
                Установите допустимое время на сборы и выезд без применения штрафа за поздний выезд
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
                    Льготное время
                  </p>
                  <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                    Выезжайте с комфортом
                  </p>
                </div>
                <div>
                  <Switch toggle={leaveToggle} setToggle={setLeaveToggle} />
                </div>
              </div>
              <div
                style={{
                  gap: px(14),
                }}
                className="flex"
              >
                {blockTheAccountPageTimeData.map(item => (
                  <div key={item?.id} className="flex flex-col">
                    <p
                      style={{
                        fontSize: px(15),
                        lineHeight: px(20),
                      }}
                      className="font-normal opacity-50"
                    >
                      {item?.title}
                    </p>

                    <div
                      style={{
                        gap: px(10),
                      }}
                      className="flex flex-row"
                    >
                      {item?.data?.map(el => (
                        <div key={el?.id}>
                          <p
                            style={{
                              fontSize: px(15),
                              lineHeight: px(20),
                              paddingBottom: px(20),
                            }}
                            className="font-normal  opacity-50"
                          >
                            {el?.subTitle}
                          </p>
                          <p
                            style={{
                              fontSize: px(20),
                              lineHeight: px(26),
                            }}
                            className="font-normal text-black"
                            onClick={() => openPicker(el?.id)}
                          >
                            {el?.id === 1
                              ? `${time?.hour}`
                              : el?.id === 3
                                ? `${endTime?.hour}`
                                : el?.id === 2
                                  ? `${
                                      +startDate?.day < 10 ? `0${startDate?.day}` : startDate?.day
                                    }.${
                                      selectionsDate?.month?.indexOf(startDate?.month) + 1 < 10
                                        ? `0${selectionsDate?.month?.indexOf(startDate?.month) + 1}`
                                        : selectionsDate?.month?.indexOf(startDate?.month) + 1
                                    }.${String(startDate?.year).slice(2, 4)}`
                                  : `${+endDate?.day < 10 ? `0${endDate?.day}` : endDate?.day}.${
                                      selectionsDate?.month?.indexOf(endDate?.month) + 1 < 10
                                        ? `0${selectionsDate?.month?.indexOf(endDate?.month) + 1}`
                                        : selectionsDate?.month?.indexOf(endDate?.month) + 1
                                    }.${String(endDate?.year).slice(2, 4)}`}
                          </p>
                          <hr
                            className="text-black opacity-30"
                            style={{
                              marginTop: px(5),
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AccessSettings;
