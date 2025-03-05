/* eslint-disable prefer-template */
/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable no-shadow */
import { blockCompetitionCabinet } from '@actions/competition';
import { blockEvent } from '@actions/event';
import { blockGuideCabinet } from '@actions/guide';
import { CustomAlert, DatePicker, Main } from '@components';
import { Checkbox } from '@components/checkbox';
import { StyledInput } from '@components/styled-input';
import { Switch } from '@components/switch';
import {
  blockTheAccountPageTimeData,
  getDaysInMonth,
  profileTypes,
  selectionsDate,
  timeDate,
} from '@constants/Component';
import { px } from '@constants/Px';
import { authActiveIdSelector, authActiveType } from '@selectors/auth';
import { competitionSelector } from '@selectors/competition';
import { eventObjectSelector } from '@selectors/get-event';
import { guideSelector } from '@selectors/guide';
import { format, fromZonedTime, toZonedTime } from 'date-fns-tz';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

import { cabinetStatusTypes } from '@/new-architecture/constants/types';

export const months = {
  Jan: '01',
  Feb: '02',
  Mar: '03',
  Apr: '04',
  May: '05',
  Jun: '06',
  Jul: '07',
  Aug: '08',
  Sep: '09',
  Oct: '10',
  Nov: '11',
  Dec: '12',
};

export const BlockTheAccountPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const activeId = useSelector(authActiveIdSelector);
  const activeType = useSelector(authActiveType);
  const event = useSelector(
    activeType === 'competition'
      ? competitionSelector
      : activeType === 'guide'
        ? guideSelector
        : eventObjectSelector,
  );

  console.log('event', event);

  const { timeZone, blockStartAt, blockEndsAt } = event;

  const date = toZonedTime(new Date(), timeZone);
  const hour = date?.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();

  const [value, setValue] = useState();
  const [show, setShow] = useState(false);
  const [isChecked, setIsChecked] = useState(event?.status === cabinetStatusTypes.BLOCKED);
  const [toggle, setToggle] = useState(event?.status === cabinetStatusTypes.BLOCKED);
  const [showAlert, setShowAlert] = useState(true);
  const [id, setId] = useState();

  const parseTime = dateStr => ({
    hour: dateStr ? toZonedTime(dateStr, timeZone).toString().slice(16, 21) : `${hour}:00`,
  });

  const parseDate = dateStr => {
    if (dateStr) {
      const dateObj = toZonedTime(dateStr, timeZone);
      return {
        day: format(dateObj, 'dd'),
        month: format(dateObj, 'MM'),
        year: format(dateObj, 'yyyy'),
      };
    }
    return {
      day: `${currentDay}`,
      month: selectionsDate?.month[currentMonth],
      year: `${currentYear}`,
    };
  };

  const buildISODate = (date, time) => {
    const { year } = date;
    const monthNum = selectionsDate.month.indexOf(date.month) + 1;
    const month = monthNum >= 10 ? String(monthNum) : `0${monthNum}`;
    const day = date.day.length > 1 ? date.day : `0${date.day}`;
    const hour = time.hour.length < 5 ? `0${time.hour}` : time.hour;

    return fromZonedTime(`${year}-${month}-${day}T${hour}:00.000`, timeZone);
  };

  const [time, setTime] = useState(parseTime(blockStartAt));
  const [startDate, setStartDate] = useState(parseDate(blockStartAt));
  const [endTime, setEndTime] = useState(parseTime(blockEndsAt));
  const [endDate, setEndDate] = useState(parseDate(blockEndsAt));

  const changeHandler = e => {
    setValue(e.target.value);
  };

  const openPicker = value => {
    setId(value);
    setShow(true);
  };

  const onClickButtonClose = () => {
    setToggle(!toggle);
  };

  useLayoutEffect(() => {
    setShowAlert(!showAlert);
  }, [toggle]);

  const handleUnblock = async () => {
    const data =
      activeType === profileTypes.COMPETITION || activeType === profileTypes.GUIDE
        ? {
            eventId: activeId,
            blockStartsAt: date.toISOString(),
            blockEndsAt: date.toISOString(),
            blockMessage: '',
          }
        : {
            eventId: activeId,
            blockStartsAt: blockStartAt,
            blockEndsAt: date.toISOString(),
            blockMessage: '',
          };

    // await тут все таки нужен))

    if (activeType === profileTypes.COMPETITION) {
      await dispatch(blockCompetitionCabinet({ data, id: activeId }));
    } else if (activeType === 'guide') {
      await dispatch(blockGuideCabinet({ data, id: activeId }));
    } else {
      await dispatch(blockEvent(data));
    }

    const route =
      activeType === profileTypes.COMPETITION
        ? '/user-competition'
        : activeType === profileTypes.GUIDE
          ? '/user-guide'
          : '/user-object';
    navigate(route);
  };

  const handleBlock = () => {
    const requestData = {
      eventId: activeId,
      blockStartsAt: buildISODate(startDate, time),
      blockEndsAt: buildISODate(endDate, endTime),
      blockMessage: value,
    };

    if (activeType === profileTypes.COMPETITION) {
      dispatch(blockCompetitionCabinet({ data: requestData, id: activeId }));
    } else if (activeType === profileTypes.GUIDE) {
      dispatch(blockGuideCabinet({ data: requestData, id: activeId }));
    } else {
      dispatch(blockEvent(requestData));
    }

    navigate('/holiday', {
      state: {
        endDate: buildISODate(endDate, endTime),
        blockMessage: value,
        prevPage: 'block',
      },
    });
  };

  const onClickButtonSubmit = () => {
    if (event?.status === cabinetStatusTypes.BLOCKED) {
      handleUnblock();
    } else {
      handleBlock();
    }
  };

  const formatDate = (date, monthsArray) => {
    const day = String(date.day).padStart(2, '0');
    let month;
    if (date.month.length === 2) {
      month = date.month;
    } else {
      const index = monthsArray.indexOf(date.month);
      month = index >= 0 ? String(index + 1).padStart(2, '0') : date.month;
    }
    const year = String(date.year).length > 2 ? String(date.year).slice(-2) : date.year;
    return `${day}.${month}.${year}`;
  };

  const getDisplayValue = (id, time, endTime, startDate, endDate, selectionsDate) => {
    if (id === 1) return time.hour;
    if (id === 3) return endTime.hour;
    if (id === 2) return formatDate(startDate, selectionsDate.month);
    return formatDate(endDate, selectionsDate.month);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Main title="Заблокировать кабинет" light lineHeight={32}>
      <DatePicker
        singleItem={id === 1 || id === 3}
        title="Календарь"
        setShow={setShow}
        show={show}
        isDate={id === 2 || id === 4}
        data={
          id === 2 || id === 4
            ? {
                ...selectionsDate,
                day: selectionsDate?.day?.slice(
                  0,
                  1 +
                    getDaysInMonth(
                      startDate?.year,
                      selectionsDate?.month?.indexOf(startDate?.month) + 1,
                    ),
                ),
              }
            : timeDate
        }
        setPickerValue={
          id === 1
            ? setTime
            : id === 2
              ? setStartDate
              : id === 3
                ? setEndTime
                : id === 4
                  ? setEndDate
                  : () => {}
        }
        pickerValue={
          id === 1 ? time : id === 2 ? startDate : id === 3 ? endTime : id === 4 ? endDate : ''
        }
        buttonTitle="Применить"
        isLine
      />
      <p
        className="font-normal"
        style={{
          fontSize: px(15),
          lineHeight: px(20),
        }}
      >
        Временно запретить просмотр страницы, и ввод надписи на входе:
      </p>
      <div
        style={{
          paddingTop: px(16),
          paddingBottom: px(17),
        }}
      >
        <StyledInput
          maxLength={60}
          textOpacity={50}
          placeholderOpacity={50}
          title="Ваша надпись на входе"
          value={value && value?.toString()?.charAt(0)?.toUpperCase() + value?.toString()?.slice(1)}
          onChange={e => changeHandler(e)}
          placeholder="Введите текст (не > 60 зн.)"
        />
      </div>

      <div className="flex flex-row items-center ">
        <div
          style={{
            paddingRight: px(17),
            marginBottom: px(10),
          }}
        >
          <p
            className="font-normal"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            Заблокировать
          </p>
          <p
            className="font-normal"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            Указать период
          </p>
        </div>
        <Checkbox onChange={e => setIsChecked(e.target.checked)} checked={isChecked} />
        <div
          style={{
            paddingLeft: px(36),
          }}
        >
          <Switch toggle={toggle} setToggle={setToggle} />
        </div>
      </div>
      {isChecked && (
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
                className="font-normal  opacity-50"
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
                      aria-hidden
                      style={{
                        fontSize: px(20),
                        lineHeight: px(26),
                      }}
                      className="font-normal text-black"
                      onClick={() => {
                        if (event?.status === cabinetStatusTypes.BLOCKED) return;
                        openPicker(el?.id);
                      }}
                    >
                      {getDisplayValue(el?.id, time, endTime, startDate, endDate, selectionsDate)}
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
      )}
      {showAlert && (
        <CustomAlert
          onClickButtonSubmit={onClickButtonSubmit}
          onClickButtonClose={onClickButtonClose}
          title={
            event?.status === cabinetStatusTypes.BLOCKED
              ? 'Разблокировать кабинет?'
              : 'Временно заблокировать кабинет?'
          }
          buttonLeftText="Отмена"
          buttonRightText="Да"
        />
      )}
    </Main>
  );
};
