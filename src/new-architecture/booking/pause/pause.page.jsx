import { px } from '@utils';
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { setPause, setSport } from '../../../actions/booking';
import { getCompetitions } from '../../../actions/competition';
import { PeriodDatepicker, Switch } from '../../../components';
import { getDaysInMonth, selectionsDate, timeDate } from '../../../constants/Component';
import { toISO8601 } from '../../../constants/Function';
import { listOfCompetitionsSelector } from '../../../selectors/competition';
import { TypesIcon } from '../../../types/TypesIcon';
import { Button, Dropdown, Icon } from '../../shared';
import { LocationTypes } from '../constants/types';
import { Header } from '../shared/header';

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

// MOCK DATA
const currentFields = {
  isClose: false,
  firstDay: false,
  lastDay: false,
  startTime: {
    hour: '16:00',
  },
  endTime: {
    hour: '16:00',
  },
  startDate: {
    day: '4',
    month: 'Июль',
    year: '2024',
  },
  endDate: {
    day: '4',
    month: 'Август',
    year: '2024',
  },
};

const type = LocationTypes.SPORT;

export const PausePage = () => {
  const [showPicker, setShowPicker] = useState(false);
  const [pickerId, setPickerId] = useState(1);
  const [fields, setFields] = useState(currentFields);
  const dispatch = useDispatch();
  const competitions = useSelector(listOfCompetitionsSelector);

  const openPicker = value => {
    if (value === 1 || value === 3) {
      setPickerId(value);
      setShowPicker(true);
    }
  };

  useEffect(() => {
    if (type === LocationTypes.SPORT) dispatch(getCompetitions());
  }, [type]);

  const items = useMemo(() => {
    if (competitions) {
      return [
        { label: 'Нет в списке', value: null },
        ...competitions.map(({ name: label, id: value }) => ({
          label,
          value,
        })),
      ];
    }
    return [];
  }, [competitions]);

  return (
    <main>
      <Header showLeftBackButton={false} showLeftIconElement={false} hideBorderBottom />
      <div
        style={{
          paddingTop: px(19),
          paddingBottom: px(60),
        }}
      >
        <div className="flex items-center" style={{ paddingLeft: px(34), marginBottom: px(23) }}>
          <div style={{ marginRight: px(10) }}>
            {type === LocationTypes.PAUSE ? (
              <Icon
                type={TypesIcon.REPAIR}
                viewBox="0 0 36.961 35.778"
                width={px(25.69)}
                height={px(24.87)}
                className="text-[#000000] invert"
              />
            ) : (
              <Icon
                type={TypesIcon.COMPETITION}
                viewBox="0 0 31 35.778"
                width={px(21.42)}
                height={px(24.72)}
                className="text-[#000000] invert"
              />
            )}
          </div>
          <p style={{ fontSize: px(32), lineHeight: px(43), fontWeight: 300 }}>
            {type === LocationTypes.PAUSE ? 'Профилактика' : 'Соревнования'}
          </p>
        </div>
        <div className="container">
          <p style={{ fontSize: px(32), lineHeight: px(32), fontWeight: 300 }}>
            {type === LocationTypes.PAUSE ? 'Закрыть' : 'Открыть'}
          </p>
          <p style={{ fontSize: px(32), lineHeight: px(32), fontWeight: 300, marginBottom: px(5) }}>
            для провеления
          </p>
          <p
            style={{ fontSize: px(15), lineHeight: px(20), fontWeight: 400, marginBottom: px(19) }}
          >
            {type === LocationTypes.PAUSE
              ? 'Меняйте период, в зависимости от необходимости, задач и условий:'
              : 'Меняйте период, в зависимости от задач, условий, погоды и сезона:'}
          </p>
          <div>
            <div className="flex items-center justify-between" style={{ marginBottom: px(10) }}>
              <div>
                <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
                  {type === LocationTypes.PAUSE ? 'Закрыть' : 'Открыть'}
                </p>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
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
              time={fields?.startTime}
              endTime={fields?.endTime}
              startDate={fields?.startDate}
              endDate={fields?.endDate}
              datePickerArray={[
                {
                  singleItem: true,
                  title: 'Время',
                  data: timeDate,
                  pickerValue: fields?.startTime,
                  setPickerValue: startTime => setFields({ ...fields, startTime }),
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
                        getDaysInMonth(fields?.startDate?.year, getMonth(fields?.startDate?.month)),
                    ),
                  },
                  pickerValue: fields?.startDate,
                  setPickerValue: startDate => setFields({ ...fields, startDate }),
                  date: undefined,
                },
                {
                  singleItem: true,
                  title: 'Время',
                  data: timeDate,
                  pickerValue: fields?.endTime,
                  setPickerValue: endTime => setFields({ ...fields, endTime }),
                },
                {
                  singleItem: false,
                  title: 'Календарь. Период',
                  data: {
                    ...selectionsDate,
                    day: selectionsDate?.day?.slice(
                      0,
                      1 + getDaysInMonth(fields?.endDate?.year, getMonth(fields?.endDate?.month)),
                    ),
                  },
                  pickerValue: fields?.endDate,
                  setPickerValue: endDate => setFields({ ...fields, endDate }),
                },
              ]}
              openPicker={openPicker}
              gap={14}
              show={showPicker}
              setShow={setShowPicker}
              id={pickerId}
              paddingBottom={13}
            />
            <div
              className="flex items-center justify-between"
              style={{ marginTop: px(20), marginBottom: px(5) }}
            >
              <div>
                <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
                  1-й день
                </p>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Предлагать для бронирования ночь и утро
                </p>
              </div>
              <div>
                <Switch
                  toggle={fields?.firstDay || false}
                  setToggle={firstDay => setFields({ ...fields, firstDay })}
                />
              </div>
            </div>

            <div className="flex items-center justify-between" style={{ marginBottom: px(15) }}>
              <div>
                <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
                  Последний день
                </p>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Предлагать для бронирования вечер и ночь
                </p>
              </div>
              <div>
                <Switch
                  toggle={fields?.lastDay || false}
                  setToggle={lastDay => setFields({ ...fields, lastDay })}
                />
              </div>
            </div>

            {type === LocationTypes.SPORT && (
              <div style={{ marginBottom: px(10) }}>
                <Dropdown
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
              marginBottom: px(20),
            }}
            fontSize={20}
            lineHeight={26}
            height={60}
            borderRadius={0}
            disabled={!fields?.isClose}
            onClick={() => {
              const requestData = {
                sectionIds: [1795],
                startDate: `${toISO8601(fields?.startDate, fields?.startTime).slice(
                  0,
                  10,
                )} ${fields?.startTime.hour}:00`,
                endDate: `${toISO8601(fields?.endDate, fields?.endTime).slice(
                  0,
                  10,
                )} ${fields?.endTime.hour}:00`,
                firstDay: fields?.firstDay,
                lastDay: fields?.lastDay,
              };
              dispatch(
                type === LocationTypes.PAUSE
                  ? setPause(requestData)
                  : setSport({ ...requestData, competitionId: fields?.competitionId }),
              );
            }}
          >
            Применить
          </Button>
          <p
            aria-hidden
            onClick={() => {}}
            style={{ fontSize: px(15), lineHeight: px(20) }}
            className="text-center font-normal text-[#FF0A0A]"
          >
            {type === LocationTypes.PAUSE ? 'Удалить Профилактику' : 'Удалить Соревнование'}
          </p>
        </div>
      </div>
    </main>
  );
};
export default PausePage;
