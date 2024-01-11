import React, { useEffect, useState } from 'react';

import {
  blockTheAccountPageTimeData,
  getDaysInMonth,
  selectionsDate,
  timeDate,
} from '../constants/Component';
import { hoursNumber } from '../constants/Component/date-picker';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
// eslint-disable-next-line import/no-cycle
import {
  AccessSettingsBooking,
  AccessSettingsDiscounts,
  AccessSettingsPeriod,
  AccessSettingsTime,
  Checkbox,
  DatePicker,
  Sector,
} from '.';
import { useDispatch } from 'react-redux';
import { updateGroup } from '../actions/allow-group/thunks';

export const AccessSettings = ({ data, sectors }) => {
  const dispatch = useDispatch();
  const date = new Date();
  const hour = date?.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();
  const [monday, setMonday] = useState(
    data?.workdays[0] === true ? 'workday' : data?.weekends[0] === true ? 'weekday' : '',
  );
  const [tuesday, setTuesday] = useState(
    data?.workdays[1] === true ? 'workday' : data?.weekends[1] === true ? 'weekday' : '',
  );
  const [wednesday, setWednesday] = useState(
    data?.workdays[2] === true ? 'workday' : data?.weekends[2] === true ? 'weekday' : '',
  );
  const [thursday, setThursday] = useState(
    data?.workdays[3] === true ? 'workday' : data?.weekends[3] === true ? 'weekday' : '',
  );
  const [friday, setFriday] = useState(
    data?.workdays[4] === true ? 'workday' : data?.weekends[4] === true ? 'weekday' : '',
  );
  const [saturday, setSaturday] = useState(
    data?.workdays[5] === true ? 'workday' : data?.weekends[5] === true ? 'weekday' : '',
  );
  const [sunday, setSunday] = useState(
    data?.workdays[6] === true ? 'workday' : data?.weekends[6] === true ? 'weekday' : '',
  );
  const [hide, setHide] = useState(true);
  const [openToggle, setOpenToggle] = useState(false);
  const [blockToggle, setBlockToggle] = useState(false);
  const [leaveToggle, setLeaveToggle] = useState(false);
  const [id, setId] = useState();
  const [show, setShow] = useState(false);
  const [showHours, setShowHours] = useState(false);
  const [showHoursFull, setShowHoursFull] = useState(false);
  const [cash, setCash] = useState(false);
  const [money, setMoney] = useState(false);
  const [card, setCard] = useState(false);
  const [periodValue, setPeriodValue] = useState({
    period: {
      period: data?.prefDeparture,
    },
  });

  const [hoursNumberValue, setHoursNumberValue] = useState({
    hoursNumber: {
      hoursNumber: '24',
    },
  });

  const [hoursNumberValueFull, setHoursNumberValueFull] = useState({
    hoursNumber: {
      hoursNumber: '48',
    },
  });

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

  const onChangeValue = value => {
    setHoursNumberValue({
      ...date,
      hoursNumber: value,
    });
  };

  const onChangeValueFull = value => {
    setHoursNumberValueFull({
      ...date,
      hoursNumber: value,
    });
  };

  useEffect(() => {
    if (data)
      dispatch(
        updateGroup({
          data: {
            workdays: [
              monday === 'workday',
              tuesday === 'workday',
              wednesday === 'workday',
              thursday === 'workday',
              friday === 'workday',
              saturday === 'workday',
              sunday === 'workday',
            ],
            weekends: [
              monday === 'weekday',
              tuesday === 'weekday',
              wednesday === 'weekday',
              thursday === 'weekday',
              friday === 'weekday',
              saturday === 'weekday',
              sunday === 'weekday',
            ],
          },
          id: data.id,
        }),
      );
  }, [monday, tuesday, thursday, wednesday, friday, saturday, sunday]);

  useEffect(() => {
    if (data)
      dispatch(
        updateGroup({
          data: {
            prefDeparture: periodValue.period.period,
          },
          id: data.id,
        }),
      );
  }, [periodValue]);

  console.log(periodValue);

  useEffect(() => {
    if (data)
      dispatch(
        updateGroup({
          data: {
            payment: [card ? 'card' : '', money ? 'money' : '', cash ? 'cash' : ''],
          },
          id: data.id,
        }),
      );
  }, [card, money, cash]);

  useEffect(() => {
    data &&
      data?.weekends?.length > 0 &&
      setMonday(data.workdays[0] ? 'workday' : data.weekends[0] ? 'weekday' : '');
    data &&
      data?.weekends?.length > 0 &&
      setTuesday(data.workdays[1] ? 'workday' : data.weekends[1] ? 'weekday' : '');
    data &&
      data?.weekends?.length > 0 &&
      setWednesday(data.workdays[2] ? 'workday' : data.weekends[2] ? 'weekday' : '');
    data &&
      data?.weekends?.length > 0 &&
      setThursday(data.workdays[3] ? 'workday' : data.weekends[3] ? 'weekday' : '');
    data &&
      data?.weekends?.length > 0 &&
      setFriday(data.workdays[4] ? 'workday' : data.weekends[4] ? 'weekday' : '');
    data &&
      data?.weekends?.length > 0 &&
      setSaturday(data.workdays[5] ? 'workday' : data.weekends[5] ? 'weekday' : '');
    data &&
      data?.weekends?.length > 0 &&
      setSunday(data.workdays[6] ? 'workday' : data.weekends[6] ? 'weekday' : '');
    data && data?.payment?.length > 0 && setCash(data?.payment?.includes('cash'));
    data && data?.payment?.length > 0 && setCard(data?.payment?.includes('card'));
    data && data?.payment?.length > 0 && setMoney(data?.payment?.includes('money'));
  }, []);
  console.log(data);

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
                    onChange={() => {
                      if (monday === 'workday') setMonday('');
                      else setMonday('workday');
                    }}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>в</p>
                <div>
                  <Checkbox
                    checked={tuesday === 'workday'}
                    onChange={() => {
                      if (tuesday === 'workday') setTuesday('');
                      else setTuesday('workday');
                    }}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>с</p>
                <div>
                  <Checkbox
                    checked={wednesday === 'workday'}
                    onChange={() => {
                      if (wednesday === 'workday') setWednesday('');
                      else setWednesday('workday');
                    }}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>ч</p>
                <div>
                  <Checkbox
                    checked={thursday === 'workday'}
                    onChange={() => {
                      if (thursday === 'workday') setThursday('');
                      else setThursday('workday');
                    }}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
                <div>
                  <Checkbox
                    checked={friday === 'workday'}
                    onChange={() => {
                      if (friday === 'workday') setFriday('');
                      else setFriday('workday');
                    }}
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
                    onChange={() => {
                      if (saturday === 'workday') setSaturday('');
                      else setSaturday('workday');
                    }}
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
                    onChange={() => {
                      if (sunday === 'workday') setSunday('');
                      else setSunday('workday');
                    }}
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
                    onChange={() => {
                      if (monday === 'weekday') setMonday('');
                      else setMonday('weekday');
                    }}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>в</p>
                <div>
                  <Checkbox
                    checked={tuesday === 'weekday'}
                    onChange={() => {
                      if (tuesday === 'weekday') setTuesday('');
                      else setTuesday('weekday');
                    }}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>с</p>
                <div>
                  <Checkbox
                    checked={wednesday === 'weekday'}
                    onChange={() => {
                      if (wednesday === 'weekday') setWednesday('');
                      else setWednesday('weekday');
                    }}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>ч</p>
                <div>
                  <Checkbox
                    checked={thursday === 'weekday'}
                    onChange={() => {
                      if (thursday === 'weekday') setThursday('');
                      else setThursday('weekday');
                    }}
                    margin="0"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center" style={{ gap: px(20) }}>
                <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
                <div>
                  <Checkbox
                    checked={friday === 'weekday'}
                    onChange={() => {
                      if (friday === 'weekday') setFriday('');
                      else setFriday('weekday');
                    }}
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
                    onChange={() => {
                      if (saturday === 'weekday') setSaturday('');
                      else setSaturday('weekday');
                    }}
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
                    onChange={() => {
                      if (sunday === 'weekday') setSunday('');
                      else setSunday('weekday');
                    }}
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
                  <Checkbox
                    className="search-menu-filter-block-checkbox"
                    checked={card}
                    onChange={() => setCard(!card)}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Денежные переводы
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox
                    className="search-menu-filter-block-checkbox"
                    checked={money}
                    onChange={() => setMoney(!money)}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Наличные
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <Checkbox
                    className="search-menu-filter-block-checkbox"
                    checked={cash}
                    onChange={() => setCash(!cash)}
                  />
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
                  className={`font-normal ${
                    hoursNumberValueFull.hoursNumber?.hoursNumber === '0'
                      ? 'text-[#FF0A0A]'
                      : 'text-[#39CA24]'
                  }`}
                  onClick={() => setShowHoursFull(true)}
                  aria-hidden
                >
                  {hoursNumberValueFull.hoursNumber?.hoursNumber}
                </p>
                <DatePicker
                  singleItem
                  title="Возврат денег"
                  show={showHoursFull}
                  setShow={setShowHoursFull}
                  data={hoursNumber}
                  setPickerValue={onChangeValueFull}
                  pickerValue={hoursNumberValueFull.hoursNumber}
                  buttonTitle="Применить"
                  isLine
                />
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  0 % возврат за менее (часов)
                </p>
                <p
                  style={{ fontSize: px(20), lineHeight: px(20) }}
                  className={`font-normal ${
                    hoursNumberValue.hoursNumber?.hoursNumber === '0'
                      ? 'text-[#FF0A0A]'
                      : 'text-[#39CA24]'
                  }`}
                  onClick={() => setShowHours(true)}
                  aria-hidden
                >
                  {hoursNumberValue?.hoursNumber?.hoursNumber}
                </p>
                <DatePicker
                  singleItem
                  title="Возврат денег"
                  show={showHours}
                  setShow={setShowHours}
                  data={hoursNumber}
                  setPickerValue={onChangeValue}
                  pickerValue={hoursNumberValue?.hoursNumber}
                  buttonTitle="Применить"
                  isLine
                />
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(20) }}>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  100 % при отказе в заезде
                </p>
                <div style={{ paddingRight: px(8) }}>
                  <div
                    style={{
                      width: px(17),
                      height: px(17),
                      backgroundColor: '#39CA24',
                      cursor: 'pointer',
                    }}
                  ></div>
                  {/* <Checkbox className="search-menu-filter-block-checkbox" green /> */}
                </div>
              </div>
            </div>

            <AccessSettingsDiscounts data={data} />

            <AccessSettingsBooking data={data} />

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

            <AccessSettingsPeriod date={periodValue} setDate={setPeriodValue} />
          </div>
        )}
      </div>
    </section>
  );
};

export default AccessSettings;
