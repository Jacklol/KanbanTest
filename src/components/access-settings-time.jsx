import React, { useEffect, useState } from 'react';

import {
  blockTheAccountPageTimeData,
  getDaysInMonth,
  selectionsDate,
  timeDate,
} from '../constants/Component';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { DatePicker } from './date-picker';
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

export const AccessSettingsTime = ({
  time,
  setTime,
  startDate,
  setStartDate,
  endTime,
  setEndTime,
  endDate,
  setEndDate,
  title,
  subTitle,
  description,
  openToggle,
  setOpenToggle,
}) => {
  /* const [openToggle, setOpenToggle] = useState(false); */
  const [id, setId] = useState();
  const [show, setShow] = useState(false);

  const openPicker = value => {
    setId(value);
    setShow(true);
  };

  return (
    <>
      <DatePicker
        isLine
        singleItem={id === 1 || id === 3}
        title="Календарь"
        setShow={setShow}
        show={show}
        isDate={id === 2 || (id === 4 && true)}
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
      />

      <div style={{ marginBottom: px(19) }}>
        <p style={{ fontSize: px(32), lineHeight: px(32) }}>{title}</p>
        <p
          style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(19) }}
          className="font-normal"
        >
          {subTitle}
        </p>
        <div className="flex items-center justify-between" style={{ marginBottom: px(10) }}>
          <div>
            <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
              {description}
            </p>
            <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
              Указаь период
            </p>
          </div>
          <div>
            <Switch toggle={openToggle} setToggle={setOpenToggle} />
          </div>
        </div>
        {openToggle && (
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
                              ? `${+startDate?.day < 10 ? `0${startDate?.day}` : startDate?.day}.${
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
        )}
      </div>
    </>
  );
};

export default AccessSettingsTime;
