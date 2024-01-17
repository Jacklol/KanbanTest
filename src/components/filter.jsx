import React, { useContext, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { sectionPost } from '../actions/section';
import {
  filterObjectData,
  filterPlaceData,
  fishingFilterData,
  menuObjectFiltersData,
} from '../constants/Component';
import { px } from '../constants/Px';
import { AvatarFilter } from './avatar-filter';
import { Button } from './button';
import { CreateSimilarFilters } from './create-similar-filters';
import { FiltersFilterFishing } from './filters-filter-fishing';
import { FiltersFilterRest } from './filters-filter-rest';
import { FiltersFilterService } from './filters-filter-service';
import { Modal } from './Modal/modal';
import { PropagateFilter } from './propagate-filter';
import { StateContext } from './state-provider';

export const Filter = ({
  modalType,
  selectedOptionsObjectFilters,
  setSelectedOptionsObjectFilters,
  selectedObjectFiltersRest,
  setSelectedObjectFiltersRest,
  selectedObjectFiltersService,
  setSelectedObjectFiltersService,
  formData,
  setImgUrl,
  setSchemaUrl,
  imgUrl,
  schemaUrl,
  saveDescription,
  setSaveDescription,
  imgArr,
  tempImgArr,
  schemaArr,
  tempSchemaArr,
}) => {
  const [showModal, setSowModal] = useState(false);
  const [save, setSave] = useState(false);
  const [scrollIndex, setScrollIndex] = useState([1]);
  const [isShowAllFilters, setIsShowAllFilters] = useState(0);
  const { scrollRef } = useContext(StateContext);
  const dispatch = useDispatch();
  const [saveRest, setSaveRest] = useState(false);
  const [scrollIndexRest, setScrollIndexRest] = useState([1]);
  const [scrollIndexService, setScrollIndexService] = useState([1]);

  const [sectorValue, setSectorValue] = useState('0');
  const [show, setShow] = useState(false);
  const [dataPickerId, setDataPickerId] = useState(0);

  const [oneSelectedOption, setOneSelectedOption] = useState({
    1: [],
    5: [],
  });
  const [oneSelectedOptionRest, setOneSelectedOptionRest] = useState({
    1: [],
    5: [],
    8: [],
  });
  const [filterRadiobutton, setFilterRadiobutton] = useState([]);

  const [intervalStartsCountData, setIntervalStartsCountData] = useState({
    propagateIntervalStarts: [...Array.from({ length: 100 }).keys()].map(i => (i + 1).toString()),
  });

  const [saveService, setSaveService] = useState(false);

  const [intervalEndsCountData, setIntervalEndsCountData] = useState({
    propagateIntervalEnds: [...Array.from({ length: 100 }).keys()].map(i => (i + 1).toString()),
  });
  const handleIntervalStartsChange = newValue => {
    setIntervalStartsCountData(prevData => ({
      ...prevData,
      propagateIntervalStarts: [
        ...Array.from({ length: 100 - Number.parseInt(newValue, 10) }).keys(),
      ].map(i => (i + Number.parseInt(newValue, 10) + 1).toString()),
    }));
  };
  const handleIntervalEndsChange = newValue => {
    setIntervalEndsCountData(prevData => ({
      ...prevData,
      propagateIntervalEnds: [
        ...Array.from({ length: Number.parseInt(newValue, 10) - 1 }).keys(),
      ].map(i => (i + 1).toString()),
    }));
  };
  useEffect(() => {
    if (isShowAllFilters !== 0) {
      if (save && scrollRef.current) {
        scrollRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [save, scrollRef.current]);

  const scrollToBlock = () => {
    setSave(true);
    if (
      scrollIndex.includes(8) ||
      scrollIndex.includes(9) ||
      scrollIndex.includes(10) ||
      scrollIndex.includes(11) ||
      scrollIndex.includes(12)
    ) {
      setIsShowAllFilters(3);
    }
    if (
      scrollIndex.includes(4) ||
      scrollIndex.includes(5) ||
      scrollIndex.includes(6) ||
      scrollIndex.includes(7)
    ) {
      setIsShowAllFilters(2);
    }
    if (scrollIndex.includes(1) || scrollIndex.includes(2) || scrollIndex.includes(3)) {
      setIsShowAllFilters(1);
    }
    if (scrollIndex.length === 12) {
      setIsShowAllFilters(1);
    }
    if (scrollIndex.length === 0) {
      setIsShowAllFilters(0);
    }
  };

  const sendData = () => {
    //  if(modalType===1){
    //   scrollToBlock()
    //  }

    if (modalType === 2) setSaveRest(true);
    if (modalType === 3) setSaveService(true);
    if (
      (save && scrollIndex.length === 0) ||
      (saveRest && scrollIndexRest.length === 0) ||
      (saveRest && scrollIndexService.length === 0)
    )
      console.log('log');
    dispatch(sectionPost(formData));
  };

  // const onChangeValue = value => {
  //   if (dataPickerId === 0) {
  //     setDate({
  //       ...date,
  //       freeZone: value?.freeZone,
  //     });
  //   }
  //   if (dataPickerId === 1) {
  //     setDate({
  //       ...date,
  //       capacity: value?.capacity,
  //     });
  //   }
  //   if (dataPickerId === 2) {
  //     setDate({
  //       ...date,
  //       sleepingPlace: value?.sleepingPlace,
  //     });
  //   }
  //   if (dataPickerId === 3) {
  //     setDate({
  //       ...date,
  //       hotel: value?.hotel,
  //     });
  //   }
  //   if (dataPickerId === 4) {
  //     setDate({
  //       ...date,
  //       capacityObject: value?.capacityObject,
  //     });
  //   }
  //   if (dataPickerId === 5) {
  //     setDate({
  //       ...date,
  //       bedObject: value?.bedObject,
  //     });
  //   }
  //   if (dataPickerId === 6) {
  //     setDate({
  //       ...date,
  //       propagateIntervalStarts: value?.propagateIntervalStarts,
  //     });
  //   }
  //   if (dataPickerId === 7) {
  //     setDate({
  //       ...date,
  //       propagateIntervalEnds: value?.intervalEndsCountData,
  //     });
  //   }
  // };

  // const dataPickersFilters = [
  //   {
  //     pickerId: '0',
  //     title: 'FREE ZONE',
  //     data: freeZoneCountData,
  //     pickerValue: date,
  //   },
  //   {
  //     pickerId: '1',
  //     title: 'Вместимость',
  //     data: capacityCountData,
  //     pickerValue: date,
  //   },
  //   {
  //     pickerId: '2',
  //     title: 'Спальное место',
  //     data: sleepingPlaceCountData,
  //     pickerValue: date,
  //   },
  //   {
  //     pickerId: '3',
  //     title: 'Отель',
  //     data: hotelCountData,
  //     pickerValue: date,
  //   },
  //   {
  //     pickerId: '4',
  //     title: 'Вместимость',
  //     data: capacityObjectCountData,
  //     pickerValue: date,
  //   },
  //   {
  //     pickerId: '5',
  //     title: 'Спальное место',
  //     data: bedObjectCountData,
  //     pickerValue: date,
  //   },
  //   {
  //     pickerId: '6',
  //     title: 'Начало от номера',
  //     data: intervalStartsCountData,
  //     pickerValue: date,
  //   },
  //   {
  //     pickerId: '7',
  //     title: 'Конец от номера',
  //     data: bedObjectCountData,
  //     pickerValue: date,
  //   },
  // ];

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
      {modalType === 1 && (
        <div
          className="flex-column flex"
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
            <p
              className="font-normal text-[#0A84FE]"
              style={{ fontSize: px(15), lineHeight: px(20) }}
            >
              {sectorValue}
            </p>
          </div>
        </div>
      )}
      <div style={{ paddingBottom: px(20) }}>
        {modalType === 1 ? (
          menuObjectFiltersData.map(item => (
            <FiltersFilterFishing
              imgArr={imgArr}
              tempImgArr={tempImgArr}
              schemaArr={schemaArr}
              tempSchemaArr={tempSchemaArr}
              key={item.id}
              id={item.id}
              isShowAllFilters={isShowAllFilters}
              setIsShowAllFilters={setIsShowAllFilters}
              save={save}
              setSave={setSave}
              scrollIndex={scrollIndex}
              setScrollIndex={setScrollIndex}
              item={item}
              selectedOptionsObjectFilters={selectedOptionsObjectFilters}
              setSelectedOptionsObjectFilters={setSelectedOptionsObjectFilters}
              oneSelectedOption={oneSelectedOption}
              setOneSelectedOption={setOneSelectedOption}
              filterRadiobutton={filterRadiobutton}
              setFilterRadiobutton={setFilterRadiobutton}
              imgUrl={imgUrl}
              schemaUrl={schemaUrl}
              saveDescription={saveDescription}
              setSaveDescription={setSaveDescription}
              arr={
                item.id === 1
                  ? filterPlaceData
                  : item.id === 2
                    ? filterObjectData
                    : fishingFilterData
              }
              showFilt={show}
              setShow={setShow}
              // date={date}
              // setDataPickerId={setDataPickerId}
              setImgUrl={setImgUrl}
              setSchemaUrl={setSchemaUrl}
            />
          ))
        ) : modalType === 2 ? (
          <FiltersFilterRest
            selectedObjectFiltersRest={selectedObjectFiltersRest}
            setSelectedObjectFiltersRest={setSelectedObjectFiltersRest}
            scrollIndex={scrollIndexRest}
            setScrollIndex={setScrollIndexRest}
            save={saveRest}
            setSave={setSaveRest}
            oneSelectedOptionRest={oneSelectedOptionRest}
            setOneSelectedOptionRest={setOneSelectedOptionRest}
            show={show}
            setShow={setShow}
            imgUrl={imgUrl}
            schemaUrl={schemaUrl}
            setImgUrl={setImgUrl}
            setSchemaUrl={setSchemaUrl}
            saveDescription={saveDescription}
            setSaveDescription={setSaveDescription}
            // date={date}
            // setDataPickerId={setDataPickerId}
          />
        ) : (
          <FiltersFilterService
            scrollIndex={scrollIndexService}
            setScrollIndex={setScrollIndexService}
            save={saveService}
            setSave={setSaveService}
            selectedObjectFiltersService={selectedObjectFiltersService}
            setSelectedObjectFiltersService={setSelectedObjectFiltersService}
            show={show}
            setShow={setShow}
            saveDescription={saveDescription}
            setSaveDescription={setSaveDescription}
            imgUrl={imgUrl}
            setImgUrl={setImgUrl}
            // date={date}
            // setDataPickerId={setDataPickerId}
          />
        )}
      </div>
      {modalType === 1 && (
        <>
          <CreateSimilarFilters />
          <PropagateFilter
            // date={date}
            // setDataPickerId={setDataPickerId}
            setShow={setShow}
          />
        </>
      )}

      <div style={{ marginTop: px(20), marginBottom: px(20) }}>
        <Button
          style={{ width: '100%' }}
          fontSize={20}
          lineHeight={26}
          height={60}
          borderRadius={0}
          onClick={sendData}
        >
          Сохранить
        </Button>
        <p
          className="w-full text-center font-normal text-[#FA0303]"
          style={{ fontSize: px(15), lineHeight: px(20), marginTop: px(20) }}
          onClick={() => {
            setSowModal(true);
          }}
          aria-hidden
        >
          Удалить
        </p>
      </div>
      {showModal && (
        <Modal
          onClose={setSowModal}
          data={{
            title: 'Вы действительно хотите удалить',
            buttonLeftText: 'Нет',
            buttonRightText: 'Да',
          }}
        />
      )}
      {/* <DatePicker
        singleItem
        title={dataPickersFilters?.[dataPickerId]?.title}
        show={show}
        setShow={setShow}
        data={dataPickersFilters?.[dataPickerId]?.data}
        setPickerValue={onChangeValue}
        pickerValue={dataPickersFilters?.[dataPickerId]?.pickerValue}
        buttonTitle="Применить"
        isLine
      /> */}
    </>
  );
};

export default Filter;
