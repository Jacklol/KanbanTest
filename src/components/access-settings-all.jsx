import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { updateGroup } from '../actions/allow-group/thunks';
import { hoursNumber } from '../constants/Component/date-picker';
import { px } from '../constants/Px';
// eslint-disable-next-line import/no-cycle
import {
  AccessSettingsBooking,
  AccessSettingsDiscounts,
  AccessSettingsPeriod,
  AccessSettingsTime,
  Checkbox,
  DatePicker,
} from '.';
import { FieldGroup } from '../new-architecture/user-profile/offers/components/fishing-menu/components/sector-form/components';
import { useUserProfile } from '../new-architecture/user-profile/hooks';

export const AccessSettingsAll = ({
  data,
  monday,
  tuesday,
  wednesday,
  thursday,
  friday,
  saturday,
  sunday,
  setMonday,
  setTuesday,
  setWednesday,
  setThursday,
  setFriday,
  setSaturday,
  setSunday,
  cash,
  card,
  money,
  setCash,
  setCard,
  setMoney,
  hoursNumberValue,
  hoursNumberValueFull,
  setHoursNumberValue,
  setHoursNumberValueFull,
  discountCard,
  discountCert,
  discountPromo,
  discountTicket,
  setDiscountCard,
  setDiscountCert,
  setDiscountPromo,
  setDiscountTicket,
  bookingCard,
  bookingRecomendation,
  bookingTeam,
  bookingClub,
  bookingBook,
  setBookingCard,
  setBookingRecomendation,
  setBookingTeam,
  setBookingClub,
  setBookingBook,
  periodValue,
  setPeriodValue,
  isPeriod,
  setIsPeriod,
  time,
  setTime,
  startDate,
  setStartDate,
  endTime,
  setEndTime,
  endDate,
  setEndDate,
  isOpen,
  setIsOpen,
  timeBlock,
  setTimeBlock,
  startDateBlock,
  setStartDateBlock,
  endTimeBlock,
  setEndTimeBlock,
  endDateBlock,
  setEndDateBlock,
  isBlock,
  setIsBlock,
}) => {
  const dispatch = useDispatch();
  const week = [
    {
      id: 'monday',
      letter: 'п',
      day: monday,
      setDay: setMonday,
    },
    {
      id: 'tuesday',
      letter: 'в',
      day: tuesday,
      setDay: setTuesday,
    },
    {
      id: 'wednesday',
      letter: 'с',
      day: wednesday,
      setDay: setWednesday,
    },
    {
      id: 'thursday',
      letter: 'ч',
      day: thursday,
      setDay: setThursday,
    },
    {
      id: 'friday',
      letter: 'п',
      day: friday,
      setDay: setFriday,
    },
    {
      id: 'saturday',
      letter: 'с',
      day: saturday,
      setDay: setSaturday,
    },
    {
      id: 'sunday',
      letter: 'в',
      day: sunday,
      setDay: setSunday,
    },
  ];

  const date = new Date();

  const [showHours, setShowHours] = useState(false);
  const [showHoursFull, setShowHoursFull] = useState(false);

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

  const getMonth = month =>
    month === 'Январь'
      ? '01'
      : month === 'Февраль'
        ? '02'
        : month === 'Март'
          ? '03'
          : month === 'Апрель'
            ? '04'
            : month === 'Май'
              ? '05'
              : month === 'Июнь'
                ? '06'
                : month === 'Июль'
                  ? '07'
                  : month === 'Август'
                    ? '08'
                    : month === 'Сентябрь'
                      ? '09'
                      : month === 'Октябрь'
                        ? '10'
                        : month === 'Ноябрь'
                          ? '11'
                          : '12';

  const getDay = day => (day.length === 1 ? `0${day}` : day);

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
            payment: [card ? 'card' : '', money ? 'money' : '', cash ? 'cash' : ''],
            refund0: hoursNumberValue?.hoursNumber?.hoursNumber,
            refund50: hoursNumberValueFull.hoursNumber?.hoursNumber,
            discounts: [
              discountCard ? 'card' : '',
              discountCert ? 'cert' : '',
              discountPromo ? 'promo' : '',
              discountTicket ? 'ticket' : '',
            ],
            booking: [
              bookingCard ? 'card' : '',
              bookingRecomendation ? 'recomendation' : '',
              bookingTeam ? 'team' : '',
              bookingClub ? 'club' : '',
              bookingBook ? 'book' : '',
            ],
            isPrefDeparture: isPeriod,
            prefDeparture: periodValue.period.period,
            isOpen,
            openStart: `${startDate.year}-${getMonth(startDate.month)}-${getDay(startDate.day)}T${
              time.hour
            }:00.085Z`,
            openEnd: `${endDate.year}-${getMonth(endDate.month)}-${getDay(endDate.day)}T${
              endTime.hour
            }:00.085Z`,
            isBlock,
            blockStart: `${startDateBlock.year}-${getMonth(startDateBlock.month)}-${getDay(startDateBlock.day)}T${
              timeBlock.hour
            }:00.085Z`,
            blockEnd: `${endDateBlock.year}-${getMonth(endDateBlock.month)}-${getDay(endDateBlock.day)}T${
              endTimeBlock.hour
            }:00.085Z`,
          },
          id: data.id,
        }),
      );
  }, [
    monday,
    tuesday,
    thursday,
    wednesday,
    friday,
    saturday,
    sunday,
    card,
    cash,
    money,
    hoursNumberValue?.hoursNumber?.hoursNumber,
    hoursNumberValueFull.hoursNumber?.hoursNumber,
    discountCard,
    discountCert,
    discountPromo,
    discountTicket,
    bookingCard,
    bookingRecomendation,
    bookingTeam,
    bookingClub,
    bookingBook,
    periodValue,
    isPeriod,
    isOpen,
    startDate,
    endDate,
    time,
    endTime,
    isBlock,
    startDateBlock,
    endDateBlock,
    timeBlock,
    endTimeBlock,
  ]);

  /* const {
    data: { sectorFields },
    setData: setUserProfile,
    initialState: { sectorFields: defaultSectorFields },
  } = useUserProfile();

  const { payment } = sectorFields || {}; */

  return (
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
        <p style={{ fontSize: px(15), lineHeight: px(20), opacity: 0.5 }} className="font-normal">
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
        {week.map(item => (
          <div key={item.id} className="flex flex-col items-center" style={{ gap: px(20) }}>
            <p style={{ fontSize: px(10), lineHeight: px(14) }}>{item.letter}</p>
            <div>
              <Checkbox
                checked={item.day === 'workday'}
                onChange={() => {
                  if (item.day === 'workday') item.setDay('');
                  else item.setDay('workday');
                }}
                margin="0"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-end justify-between" style={{ marginBottom: px(28) }}>
        <p style={{ fontSize: px(15), lineHeight: px(20), opacity: 0.5 }} className="font-normal">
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
        {week.map(item => (
          <div key={item.id} className="flex flex-col items-center" style={{ gap: px(20) }}>
            <p style={{ fontSize: px(10), lineHeight: px(14) }}>{item.letter}</p>
            <div>
              <Checkbox
                checked={item.day === 'weekday'}
                onChange={() => {
                  if (item.day === 'weekday') item.setDay('');
                  else item.setDay('weekday');
                }}
                margin="0"
              />
            </div>
          </div>
        ))}
      </div>

      {/* <FieldGroup
        multiple
        freeZone
        title="Оплата при заезде"
        items={[
          {
            label: 'Банковские карты',
            value: 'card',
          },
          { label: 'Денежные переводы', value: 'money' },
          { label: 'Наличные', value: 'cash' },
        ]}
        value={payment}
        onChange={payment => setSectorFields({ payment })}
        onClear={() => setSectorFields({ freeZoneNumber: defaultSectorFields?.freeZoneNumber })}
      /> */}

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
            72-120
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
            />
          </div>
        </div>
      </div>

      <AccessSettingsDiscounts
        discountCard={discountCard}
        discountCert={discountCert}
        discountPromo={discountPromo}
        discountTicket={discountTicket}
        setDiscountCard={setDiscountCard}
        setDiscountCert={setDiscountCert}
        setDiscountPromo={setDiscountPromo}
        setDiscountTicket={setDiscountTicket}
      />

      <AccessSettingsBooking
        bookingCard={bookingCard}
        bookingRecomendation={bookingRecomendation}
        bookingTeam={bookingTeam}
        bookingClub={bookingClub}
        bookingBook={bookingBook}
        setBookingCard={setBookingCard}
        setBookingRecomendation={setBookingRecomendation}
        setBookingTeam={setBookingTeam}
        setBookingClub={setBookingClub}
        setBookingBook={setBookingBook}
      />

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
        openToggle={isOpen}
        setOpenToggle={setIsOpen}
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
        openToggle={isBlock}
        setOpenToggle={setIsBlock}
      />

      <AccessSettingsPeriod
        date={periodValue}
        setDate={setPeriodValue}
        leaveToggle={isPeriod}
        setLeaveToggle={setIsPeriod}
      />
    </div>
  );
};

export default AccessSettingsAll;
