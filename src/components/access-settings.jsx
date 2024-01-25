import React, { useState } from 'react';

import { selectionsDate } from '../constants/Component';
import { px } from '../constants/Px';
// eslint-disable-next-line import/no-cycle
import { AccessSettingsAll, Sector } from '.';
import { useUserProfile } from '../new-architecture/user-profile/hooks';

export const AccessSettings = ({ data, sectors }) => {
  /* const dispatch = useDispatch(); */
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

  const {
    data: { allowanceGroup },
    setData: setUserProfile,
    updateFunction: updateUserProfile,
    initialState: { allowanceGroup: defaultAllowanceGroup },
  } = useUserProfile();

  const setAllownaceGroup = fields =>
    setUserProfile({
      allowanceGroup: {
        ...allowanceGroup,
        ...fields,
      },
    });

  console.log('ALLOWANCE GROUP', allowanceGroup);

  const [hide, setHide] = useState(true);
  /* const [currentAllownaceGroup, setCurrentAllowanceGroup] =  */

  const [cash, setCash] = useState(data?.payment?.includes('cash'));
  const [money, setMoney] = useState(data?.payment?.includes('money'));
  const [card, setCard] = useState(data?.payment?.includes('card'));

  const [hoursNumberValue, setHoursNumberValue] = useState({
    hoursNumber: {
      hoursNumber: data?.refund0 || '24',
    },
  });

  const [hoursNumberValueFull, setHoursNumberValueFull] = useState({
    hoursNumber: {
      hoursNumber: data?.refund50 || '48',
    },
  });

  const [discountCard, setDiscountCard] = useState(data?.discounts?.includes('card'));
  const [discountCert, setDiscountCert] = useState(data?.discounts?.includes('cert'));
  const [discountPromo, setDiscountPromo] = useState(data?.discounts?.includes('promo'));
  const [discountTicket, setDiscountTicket] = useState(data?.discounts?.includes('ticket'));

  const [bookingCard, setBookingCard] = useState(data?.booking?.includes('card'));
  const [bookingRecomendation, setBookingRecomendation] = useState(
    data?.booking?.includes('recomendation'),
  );
  const [bookingTeam, setBookingTeam] = useState(data?.booking?.includes('team'));
  const [bookingClub, setBookingClub] = useState(data?.booking?.includes('club'));
  const [bookingBook, setBookingBook] = useState(data?.booking?.includes('book'));

  const [isPeriod, setIsPeriod] = useState(data?.isPrefDeparture);
  const [periodValue, setPeriodValue] = useState({
    period: {
      period: data?.prefDeparture || '1 час',
    },
  });

  const getMonth = month =>
    month === '01'
      ? 'Январь'
      : month === '02'
        ? 'Февраль'
        : month === '03'
          ? 'Март'
          : month === '04'
            ? 'Апрель'
            : month === '05'
              ? 'Май'
              : month === '06'
                ? 'Июнь'
                : month === '07'
                  ? 'Июль'
                  : month === '08'
                    ? 'Август'
                    : month === '09'
                      ? 'Сентябрь'
                      : month === '10'
                        ? 'Октябрь'
                        : month === '11'
                          ? 'Ноябрь'
                          : 'Декабрь';

  const [isOpen, setIsOpen] = useState(data?.isOpen);
  const [time, setTime] = useState({
    hour: data?.openStart ? data?.openStart.slice(11, 16) : `${hour}:00` || '1',
  });
  const [startDate, setStartDate] = useState({
    day: data?.openStart ? data?.openStart.slice(8, 10) : `${currentDay}` || '1',
    month: data?.openStart
      ? getMonth(data?.openStart.slice(5, 7))
      : selectionsDate?.month[currentMonth] || 'Январь',
    year: data?.openStart ? data?.openStart.slice(0, 4) : `${currentYear}` || '2024',
  });

  const [endTime, setEndTime] = useState({
    hour: data?.openEnd ? data?.openEnd.slice(11, 16) : `${hour}:00` || '1',
  });
  const [endDate, setEndDate] = useState({
    day: data?.openEnd ? data?.openEnd.slice(8, 10) : `${currentDay}` || '1',
    month: data?.openEnd
      ? getMonth(data?.openEnd.slice(5, 7))
      : selectionsDate?.month[currentMonth] || 'Январь',
    year: data?.openEnd ? data?.openEnd.slice(0, 4) : `${currentYear}` || '2024',
  });

  const [isBlock, setIsBlock] = useState(data?.isBlock);
  const [timeBlock, setTimeBlock] = useState({
    hour: data?.blockStart ? data?.blockStart.slice(11, 16) : `${hour}:00` || '1',
  });
  const [startDateBlock, setStartDateBlock] = useState({
    day: data?.blockStart ? data?.blockStart.slice(8, 10) : `${currentDay}` || '1',
    month: data?.blockStart
      ? getMonth(data?.blockStart.slice(5, 7))
      : selectionsDate?.month[currentMonth] || 'Январь',
    year: data?.blockStart ? data?.blockStart.slice(0, 4) : `${currentYear}` || '2024',
  });

  const [endTimeBlock, setEndTimeBlock] = useState({
    hour: data?.blockEnd ? data?.blockEnd.slice(11, 16) : `${hour}:00` || '1',
  });
  const [endDateBlock, setEndDateBlock] = useState({
    day: data?.blockEnd ? data?.blockEnd.slice(8, 10) : `${currentDay}` || '1',
    month: data?.blockEnd
      ? getMonth(data?.blockEnd.slice(5, 7))
      : selectionsDate?.month[currentMonth] || 'Январь',
    year: data?.blockEnd ? data?.blockEnd.slice(0, 4) : `${currentYear}` || '2024',
  });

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
            sectorNumber={item?.number}
            discount={item?.discount}
            type={item}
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
              onClick={() => {
                /* setHide(!hide); */
                setAllownaceGroup(data);
              }}
              style={{
                fontSize: px(15),
                lineHeight: px(20),
                color: '#0A84FE',
                cursor: 'pointer',
              }}
            >
              {allowanceGroup.id === data.id ? 'скрыть' : 'показать'}
            </button>
          </div>
        </div>
        <p
          style={{ width: px(260), fontSize: px(15), lineHeight: px(20), marginBottom: px(19) }}
          className="font-normal"
        >
          Выберите периоды. Установите права и условия:
        </p>

        {allowanceGroup.id === data.id && (
          <AccessSettingsAll
            data={data}
            monday={monday}
            tuesday={tuesday}
            wednesday={wednesday}
            thursday={thursday}
            friday={friday}
            saturday={saturday}
            sunday={sunday}
            setMonday={setMonday}
            setTuesday={setTuesday}
            setWednesday={setWednesday}
            setThursday={setThursday}
            setFriday={setFriday}
            setSaturday={setSaturday}
            setSunday={setSunday}
            cash={cash}
            card={card}
            money={money}
            setCash={setCash}
            setCard={setCard}
            setMoney={setMoney}
            hoursNumberValue={hoursNumberValue}
            hoursNumberValueFull={hoursNumberValueFull}
            setHoursNumberValue={setHoursNumberValue}
            setHoursNumberValueFull={setHoursNumberValueFull}
            discountCard={discountCard}
            discountCert={discountCert}
            discountPromo={discountPromo}
            discountTicket={discountTicket}
            setDiscountCard={setDiscountCard}
            setDiscountCert={setDiscountCert}
            setDiscountPromo={setDiscountPromo}
            setDiscountTicket={setDiscountTicket}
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
            periodValue={periodValue}
            setPeriodValue={setPeriodValue}
            isPeriod={isPeriod}
            setIsPeriod={setIsPeriod}
            time={time}
            setTime={setTime}
            startDate={startDate}
            setStartDate={setStartDate}
            endTime={endTime}
            setEndTime={setEndTime}
            endDate={endDate}
            setEndDate={setEndDate}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            timeBlock={timeBlock}
            setTimeBlock={setTimeBlock}
            startDateBlock={startDateBlock}
            setStartDateBlock={setStartDateBlock}
            endTimeBlock={endTimeBlock}
            setEndTimeBlock={setEndTimeBlock}
            endDateBlock={endDateBlock}
            setEndDateBlock={setEndDateBlock}
            isBlock={isBlock}
            setIsBlock={setIsBlock}
          />
        )}
      </div>
    </section>
  );
};

export default AccessSettings;
