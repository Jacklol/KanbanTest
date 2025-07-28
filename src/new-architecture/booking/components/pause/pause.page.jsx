/* eslint-disable no-shadow */
import { setPause, setSport } from '@actions/booking';
import { getCompetitions } from '@actions/competition';
import { deleteReservation, updateReservation } from '@api/booking';
import { COLORS } from '@colors';
import { PeriodDatepicker, Switch } from '@components';
import { getDaysInMonth, selectionsDate, timeDate } from '@constants/Component';
import { listOfCompetitionsSelector } from '@selectors/competition';
import { px } from '@utils';
import { differenceInDays, format, getHours, getMinutes, parse, set, subDays } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { TypesIcon } from '../../../../types/TypesIcon';
import { Button, Dropdown, Icon } from '../../../shared';
import { LocationTypes, MonthAbbrTypes, MonthTypes } from '../../constants/types';
import { useBooking } from '../../hooks';
import { Header } from '../../shared/header';

const dateFormat = 'yyyy-MM-dd HH:mm:ss';

export const PauseSportPage = () => {
  const [showPicker, setShowPicker] = useState(false);
  const [pickerId, setPickerId] = useState(1);
  const [fields, setFields] = useState();
  const dispatch = useDispatch();
  const competitions = useSelector(listOfCompetitionsSelector);
  const navigate = useNavigate();

  const {
    data: {
      previewObjectData,
      pauseSportPageType,
      object,
      competitionData,
      multySelectSectors,
      selectedLocationId,
      locations,
    },
    setData: setBooking,
    updateFunction: updateBookingFunc,
  } = useBooking();

  const openPicker = value => {
    if ((value === 1 || value === 3) && !fields?.id) {
      setPickerId(value);
      setShowPicker(true);
    }
  };

  const locationSelected = useMemo(
    () => locations?.find(item => item.id === selectedLocationId),
    [selectedLocationId, locations],
  );

  const timeZone = useMemo(() => locationSelected?.timeZone, [locationSelected]) || 'Europe/Moscow';

  const onSubmit = async () => {
    let requestData = null;

    const formatDate = dateString => {
      if (dateString !== null && dateString !== undefined && timeZone) {
        const parsedDate = parse(dateString, dateFormat, new Date());
        const zonedDate = toZonedTime(parsedDate, timeZone);
        return format(zonedDate, dateFormat);
      }
      return null;
    };

    requestData = {
      startDate: formatDate(fields?.startDate),
      endDate: formatDate(fields?.endDate),
      firstDay: fields?.firstDay,
      lastDay: fields?.lastDay,
    };

    if (multySelectSectors instanceof Object) {
      requestData.sectionIds = multySelectSectors.flatMap(({ id }) => id);
    }

    if (fields?.competitionId !== null && fields?.competitionId !== undefined) {
      requestData.competitionId = fields?.competitionId;
    }

    if (fields?.id === null) {
      dispatch(
        pauseSportPageType === LocationTypes.PAUSE
          ? setPause({ ...requestData, type: LocationTypes.PAUSE })
          : setSport({
              ...requestData,
              competitionId: fields?.competitionId,
              type: LocationTypes.SPORT,
            }),
      )
        .then(() => updateBookingFunc())
        .then(res => {
          navigate(`/booking/${object?.id}/sector-selection`);
        })
        .catch(error => console.error(error));
    } else {
      try {
        await updateReservation({ id: fields?.id, data: requestData });
        await updateBookingFunc();
        navigate(`/booking/${object?.id}/sector-selection`);
      } catch (error) {
        console.error(error);
      }
    }
  };

  useEffect(() => {
    if (pauseSportPageType === LocationTypes.SPORT) dispatch(getCompetitions());
  }, [pauseSportPageType, dispatch]);

  useEffect(() => {
    if (previewObjectData) {
      let parsedEndDate = parse(previewObjectData?.endDate, dateFormat, new Date());
      const parsedEndDateHours = getHours(parsedEndDate);
      const parsedEndDateMinutes = getMinutes(parsedEndDate);
      if (parsedEndDateHours === 0 && parsedEndDateMinutes === 0) {
        parsedEndDate = subDays(parsedEndDate, 1);
        parsedEndDate = set(parsedEndDate, {
          hours: 23,
          minutes: 59,
          seconds: 59,
        });
      }
      parsedEndDate = format(parsedEndDate, dateFormat);
      setFields({
        sectionIds: multySelectSectors?.map(item => item?.id),
        isClose: previewObjectData?.isClose || !!competitionData || false,
        firstDay: previewObjectData?.firstDay || competitionData?.firstDay || false,
        lastDay: previewObjectData?.lastDay || competitionData?.lastDay || false,
        startDate: previewObjectData?.startDate
          ? `${previewObjectData?.startDate.slice(0, 10)} ${previewObjectData?.startDate.slice(11, 19)}`
          : `${competitionData?.startDate?.toString().slice(11, 15)}-${MonthAbbrTypes[competitionData?.startDate?.toString().slice(4, 7)]}-${competitionData?.startDate?.toString().slice(8, 10)} ${competitionData?.startDate?.toString().slice(16, 24)}`,
        endDate: parsedEndDate
          ? `${parsedEndDate.slice(0, 10)} ${parsedEndDate.slice(11, 19)}`
          : `${competitionData?.endDate?.toString().slice(11, 15)}-${MonthAbbrTypes[competitionData?.endDate?.toString().slice(4, 7)]}-${competitionData?.endDate?.toString().slice(8, 10)} ${competitionData?.endDate?.toString().slice(16, 24)}`,
        competitionId: competitionData?.competitionId || null,
        id: competitionData?.id || null,
      });
    }
  }, [pauseSportPageType, previewObjectData, competitionData, multySelectSectors]);

  // eslint-disable-next-line arrow-body-style
  useEffect(() => {
    return () =>
      setBooking(prev => ({ ...prev, competitionData: false, previewObjectData: false }));
    // TODO: memoize setData function and all other booking object values
  }, []);

  const startTime = useMemo(
    () => ({
      hour: fields?.startDate?.slice(11, 16),
    }),
    [fields?.startDate],
  );

  const endTime = useMemo(
    () => ({
      hour: fields?.endDate?.slice(11, 16),
    }),
    [fields?.endDate],
  );

  const startDateValue = useMemo(
    () => ({
      year: fields?.startDate?.slice(0, 4),
      month: MonthTypes[fields?.startDate?.slice(5, 7)],
      day: fields?.startDate?.slice(8, 10),
    }),
    [fields?.startDate],
  );

  const endDateValue = useMemo(
    () => ({
      year: fields?.endDate?.slice(0, 4),
      month: MonthTypes[fields?.endDate?.slice(5, 7)],
      day: fields?.endDate?.slice(8, 10),
    }),
    [fields?.endDate],
  );

  const items = useMemo(() => {
    if (competitions) {
      return [
        { label: 'Нет в списке', value: null },
        ...competitions.map(({ name: label, id: value, isVisible }) => ({
          label,
          value,
          isVisible,
        })),
      ];
    }
    return [];
  }, [competitions]);

  const toggleLastDay = lastDay => {
    const parsedStartDate = parse(fields?.startDate, dateFormat, new Date());
    const parsedEndDate = parse(fields?.endDate, dateFormat, new Date());
    if (parsedStartDate && parsedEndDate && !fields?.id) {
      const daysCount = differenceInDays(parsedStartDate, parsedEndDate);
      if (lastDay) {
        if (daysCount) {
          setFields({ ...fields, lastDay });
        }
      } else {
        setFields({ ...fields, lastDay });
      }
    }
  };

  const toggleFirstDay = firstDay => {
    if (!fields?.id) {
      setFields({ ...fields, firstDay });
    }
  };

  const submitButtonDisabled = useMemo(() => !fields?.isClose, [fields?.isClose]);

  return (
    <main>
      <Header
        topMargin={0}
        topPadding={10}
        showCrossButton
        showLeftBackButton={false}
        showLeftIconElement={false}
        borderBottomWidth={0}
        style={{
          position: 'fixed',
          top: 0,
          width: '100%',
          zIndex: 100,
        }}
      />
      <div
        style={{
          paddingTop: px(85),
          paddingBottom: px(60),
        }}
      >
        <div className="flex items-center" style={{ marginBottom: px(29), paddingLeft: px(36) }}>
          <div style={{ marginRight: px(10) }}>
            {pauseSportPageType === LocationTypes.PAUSE ? (
              <Icon
                type={TypesIcon.REPAIR}
                viewBox="0 0 36.961 35.778"
                width={px(25.69)}
                height={px(24.87)}
                currentColor={COLORS.black}
              />
            ) : (
              <Icon
                type={TypesIcon.COMPETITION}
                viewBox="0 0 31 35.778"
                width={px(21.42)}
                height={px(24.72)}
                currentColor={COLORS.black}
              />
            )}
          </div>
          <p style={{ fontSize: px(32), lineHeight: px(32), fontWeight: 300 }}>
            {pauseSportPageType === LocationTypes.PAUSE ? 'Профилактика' : 'Соревнования'}
          </p>
        </div>
        <div className="container">
          <p style={{ fontSize: px(32), lineHeight: px(32), fontWeight: 300 }}>
            {pauseSportPageType === LocationTypes.PAUSE ? 'Закрыть' : 'Открыть'}
          </p>
          <p style={{ marginBottom: px(3), fontSize: px(32), lineHeight: px(32), fontWeight: 300 }}>
            для проведения
          </p>
          <p
            style={{ marginBottom: px(30), fontSize: px(15), lineHeight: px(18), fontWeight: 400 }}
          >
            {pauseSportPageType === LocationTypes.PAUSE
              ? 'Меняйте период, в зависимости от необходимости, задач и условий:'
              : 'Меняйте период, в зависимости от задач, условий, погоды и сезона:'}
          </p>
          <div>
            <div className="flex items-center justify-between" style={{ marginBottom: px(17) }}>
              <div>
                <p
                  style={{ fontSize: px(20), lineHeight: px(20), marginBottom: px(4) }}
                  className="font-normal"
                >
                  {pauseSportPageType === LocationTypes.PAUSE ? 'Закрыть' : 'Открыть'}
                </p>
                <p style={{ fontSize: px(15), lineHeight: px(15) }} className="font-normal">
                  Указать период
                </p>
              </div>
              <div>
                <Switch
                  toggle={fields?.isClose || false}
                  setToggle={isClose => setFields({ ...fields, isClose })}
                />
              </div>
            </div>
            <PeriodDatepicker
              time={startTime}
              endTime={endTime}
              startDate={startDateValue}
              endDate={endDateValue}
              datePickerArray={[
                {
                  singleItem: true,
                  title: 'Время',
                  data: timeDate,
                  pickerValue: startTime,
                  setPickerValue: startTime => {
                    setFields({
                      ...fields,
                      startDate: `${fields?.startDate.slice(0, 10)} ${startTime?.hour}:00`,
                    });
                  },
                  date: undefined,
                },
                {
                  singleItem: false,
                  title: 'Календарь. Период',
                  data: {
                    ...selectionsDate,
                    day: selectionsDate?.day?.slice(
                      0,
                      1 +
                        getDaysInMonth(
                          fields?.startDate?.year,
                          MonthTypes[fields?.startDate?.month],
                        ),
                    ),
                  },
                  pickerValue: startDateValue,
                  setPickerValue: startDate => setFields({ ...fields, startDate }),
                  date: undefined,
                },
                {
                  singleItem: true,
                  title: 'Время',
                  data: timeDate,
                  pickerValue: endTime,
                  setPickerValue: endTime =>
                    setFields({
                      ...fields,
                      endDate: `${fields?.endDate.slice(0, 10)} ${endTime?.hour}:00`,
                    }),
                },
                {
                  singleItem: false,
                  title: 'Календарь. Период',
                  data: {
                    ...selectionsDate,
                    day: selectionsDate?.day?.slice(
                      0,
                      1 + getDaysInMonth(fields?.endDate?.year, MonthTypes[fields?.endDate?.month]),
                    ),
                  },
                  pickerValue: endDateValue,
                  setPickerValue: endDate => setFields({ ...fields, endDate }),
                },
              ]}
              openPicker={openPicker}
              gap={14}
              show={showPicker}
              setShow={setShowPicker}
              id={pickerId}
              paddingBottom={18}
            />
            <div
              className="flex items-center justify-between"
              style={{ marginTop: px(26), marginBottom: px(11) }}
            >
              <div>
                <p
                  style={{ fontSize: px(20), lineHeight: px(20), marginBottom: px(4) }}
                  className="font-normal"
                >
                  1-й день
                </p>
                <p style={{ fontSize: px(15), lineHeight: px(18) }} className="font-normal">
                  Предлагать для бронирования ночь и утро
                </p>
              </div>
              <div>
                <Switch toggle={fields?.firstDay || false} setToggle={toggleFirstDay} />
              </div>
            </div>

            <div
              className="flex items-center justify-between"
              style={{ marginBottom: px(pauseSportPageType === LocationTypes.SPORT ? 17 : 21) }}
            >
              <div>
                <p
                  style={{ fontSize: px(20), lineHeight: px(20), marginBottom: px(4) }}
                  className="font-normal"
                >
                  Последний день
                </p>
                <p style={{ fontSize: px(15), lineHeight: px(18) }} className="font-normal">
                  Предлагать для бронирования вечер и ночь
                </p>
              </div>
              <div>
                <Switch toggle={fields?.lastDay || false} setToggle={toggleLastDay} />
              </div>
            </div>

            {pauseSportPageType === LocationTypes.SPORT && (
              <div style={{ marginBottom: px(10) }}>
                <Dropdown
                  style={{ marginTop: px(-16) }}
                  items={items}
                  // eslint-disable-next-line unicorn/consistent-destructuring
                  value={fields?.competitionId || null}
                  onChange={id =>
                    setFields({
                      ...fields,
                      competitionId: competitions?.find(i => i?.id === id)?.id,
                    })
                  }
                />
              </div>
            )}
          </div>
          <Button
            style={{
              width: '100%',
              marginBottom: px(24),
            }}
            height={60}
            fontSize={20}
            lineHeight={26}
            borderRadius={0}
            onClick={onSubmit}
            disabled={submitButtonDisabled}
          >
            Применить
          </Button>
          <p
            aria-hidden
            onClick={() => {
              deleteReservation(fields?.id)
                .then(() => updateBookingFunc())
                .then(() => {
                  navigate(`/booking/${object?.id}/sector-selection`);
                })
                .catch(error => console.error(error));
            }}
            style={{ fontSize: px(15), lineHeight: px(15), color: '#FF0A0A' }}
            className="text-center font-normal"
          >
            {pauseSportPageType === LocationTypes.PAUSE
              ? 'Удалить Профилактику'
              : 'Удалить Соревнование'}
          </p>
        </div>
      </div>
    </main>
  );
};
export default PauseSportPage;
