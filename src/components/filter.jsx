import React, { useContext, useEffect, useState } from 'react';

import {
  capacityCountData,
  filterObjectData,
  filterPlaceData,
  fishingFilterData,
  freeZoneCountData,
  menuObjectFiltersData,
} from '../constants/Component';
import { px } from '../constants/Px';
import { AvatarFilter } from './avatar-filter';
import { Button } from './button';
import { CreateSimilarFilters } from './create-similar-filters';
import { DatePicker } from './date-picker';
import { FiltersFilter } from './filters-filter';
import { PropageteFilter } from './propagete-filter';
import { StateContext } from './state-provider';

export const Filter = ({ setShowFilters }) => {
  const sleepingPlaceCountData = freeZoneCountData;
  const { save, setSave } = useContext(StateContext);
  const [scrollIndex, setScrollIndex] = useState([1]);
  const { isShowAllFilters, setIsShowAllFilters } = useContext(StateContext);
  const [sectorValue, setSectorValue] = useState('0');
  const { setSelectedOptionsObjectFilters, selectedOptionsObjectFilters } =
    useContext(StateContext);
  const [show, setShow] = useState(false);
  // Array from baraban

  const [date, setDate] = useState({
    capacity: {
      capacity: '0',
    },
    freeZone: {
      freeZone: '0',
    },
    sleepingPlace: {
      sleepingPlace: '0',
    },
  });
  const [dataPickerId, setDataPickerId] = useState(0);

  const scrollToBlock = () => {
    setSave(true);

    if (
      scrollIndex.includes(7) ||
      scrollIndex.includes(8) ||
      scrollIndex.includes(9) ||
      scrollIndex.includes(10) ||
      scrollIndex.includes(11)
    ) {
      setIsShowAllFilters(3);
    }
    if (
      scrollIndex.includes(4) ||
      scrollIndex.includes(5) ||
      scrollIndex.includes(6) ||
      scrollIndex.includes(12)
    ) {
      setIsShowAllFilters(2);
    }
    if (scrollIndex.includes(1) || scrollIndex.includes(2) || scrollIndex.includes(3)) {
      setIsShowAllFilters(1);
    }
    if (scrollIndex.length === 0 || scrollIndex.length === 10) {
      setIsShowAllFilters(1);
    }
  };

  const onChangeValue = value => {
    console.log(value, 'value222');
    if (dataPickerId === 0) {
      setDate({
        ...date,
        capacity: value,
      });
    }
    if (dataPickerId === 1) {
      setDate({
        ...date,
        freeZone: value,
      });
    }
    if (dataPickerId === 2) {
      setDate({
        ...date,
        sleepingPlace: value,
      });
    }
  };

  const dataPickersFilters = [
    {
      title: 'Вместимость',
      data: capacityCountData,
      pickerValue: date?.capacity,
    },
    {
      title: 'FREE ZONE',
      data: freeZoneCountData,
      pickerValue: date?.freeZone,
    },
    {
      title: 'Спальное место',
      data: sleepingPlaceCountData,
      pickerValue: date?.sleepingPlace,
    },
  ];

  return (
    <>
      <AvatarFilter
        sectorValue={sectorValue}
        selectedOptionsObjectFilters={selectedOptionsObjectFilters}
      />
      <p className="font-light" style={{ fontSize: px(32), lineHeight: px(43) }}>
        Фильтр
      </p>
      <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
        Создайте Условия и Описание
      </p>

      <div
        className="flex-column flex "
        style={{ marginTop: px(25), gap: px(15), marginBottom: px(37.9) }}
      >
        <div className="flex flex-row items-center justify-between">
          <p className="font-normal opacity-50" style={{ fontSize: px(20), lineHeight: px(26) }}>
            Сектор
          </p>
          <p
            className="font-normal text-[#0A84FE]"
            style={{ fontSize: px(15), lineHeight: px(20) }}
          >
            Сбросить
          </p>
        </div>
        <div className="flex flex-row items-center">
          <p
            className="font-normal "
            style={{ fontSize: px(20), lineHeight: px(26), marginRight: px(34) }}
          >
            Номер
          </p>
          {/* <p
            className="font-normal text-[#FF0A0A]"
            style={{ fontSize: px(15), lineHeight: px(20) }}
          >
            Задать номер
          </p> */}
          <p
            className="font-normal text-[#0A84FE]"
            style={{ fontSize: px(15), lineHeight: px(20) }}
          >
            {sectorValue}
          </p>
        </div>
      </div>

      <div style={{ paddingBottom: px(20) }}>
        {menuObjectFiltersData.map(item => (
          <FiltersFilter
            id={item.id}
            key={item.id}
            scrollIndex={scrollIndex}
            setScrollIndex={setScrollIndex}
            item={item}
            arr={
              item.id === 1 ? filterPlaceData : item.id === 2 ? filterObjectData : fishingFilterData
            }
            show={show}
            setShow={setShow}
            date={date}
            setDataPickerId={setDataPickerId}
          />
        ))}
      </div>

      <CreateSimilarFilters />
      <PropageteFilter />

      <div style={{ marginTop: px(20), marginBottom: px(20) }}>
        <Button
          style={{ width: '100%' }}
          fontSize={20}
          lineHeight={26}
          height={60}
          borderRadius={0}
          onClick={scrollToBlock}
        >
          Сохранить
        </Button>
        <p
          className="w-full text-center font-normal text-[#FA0303]"
          style={{ fontSize: px(15), lineHeight: px(20), marginTop: px(20) }}
          onClick={() => {
            setShowFilters(false);
            setSave(true);
          }}
        >
          Удалить
        </p>
      </div>
      <DatePicker
        singleItem
        title={dataPickersFilters?.[dataPickerId]?.title}
        show={show}
        setShow={setShow}
        data={dataPickersFilters?.[dataPickerId]?.data}
        setPickerValue={onChangeValue}
        pickerValue={dataPickersFilters?.[dataPickerId]?.pickerValue}
        buttonTitle="Применить"
      />
    </>
  );
};

export default Filter;
