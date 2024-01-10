import React, { useContext, useEffect, useState } from 'react';

import {
  capacityCountData,
  filterObjectData,
  filterPlaceData,
  fishingFilterData,
  menuObjectFiltersData,
} from '../constants/Component';
import { px } from '../constants/Px';
import AvatarFilter from './avatar-filter';
import Button from './button';
import CreateSimilarFilters from './create-similar-filters';
import DatePicker from './date-picker';
import FiltersFilter from './filters-filter';
import FiltersFilterRest from './filters-filter-rest';
import { Modal } from './Modal/modal';
import PropageteFilter from './propagete-filter';
import { StateContext } from './state-provider';
import FiltersFilterService from './filters-filter-servise';
import { useDispatch } from 'react-redux';
import { sectionPost } from './../actions/section';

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
  setSchemaUrl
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

  const [showCapacity, setShowCapacity] = useState(false);
  const [capacityCount, setCapacityCount] = useState(0);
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

const sendData = () =>{
 if(modalType===1){
  scrollToBlock
 }

  if(save && scrollIndex.length===0 || saveRest && scrollIndexRest.length===0 || saveRest && scrollIndexService.length===0 )
  console.log('erger')
 { dispatch(sectionPost( formData ));}
}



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
              className={`font-normal ${sectorValue === '0' ? 'text-[#FF0A0A]' : 'text-[#0A84FE]'}`}
              style={{ fontSize: px(15), lineHeight: px(20) }}
            >
              {sectorValue}
            </p>
          </div>
        </div>
      )}

      <div style={{ paddingBottom: px(20) }}>
        {modalType === 2 ? (
          <FiltersFilterRest
            selectedObjectFiltersRest={selectedObjectFiltersRest}
            setSelectedObjectFiltersRest={setSelectedObjectFiltersRest}
            scrollIndex={scrollIndexRest}
            setScrollIndex={setScrollIndexRest}
            save={saveRest}
            setSave={setSaveRest}
            oneSelectedOptionRest={oneSelectedOptionRest}
            setOneSelectedOptionRest={setOneSelectedOptionRest}
          />
        ) : modalType === 3 ? (
          <FiltersFilterService
            scrollIndex={scrollIndexService}
            setScrollIndex={setScrollIndexService}
            save={saveRest}
            setSave={setSaveRest}
            selectedObjectFiltersService={selectedObjectFiltersService}
            setSelectedObjectFiltersService={setSelectedObjectFiltersService}
          />
        ) : (
          menuObjectFiltersData.map(item => (
            <FiltersFilter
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
              capacityCount={capacityCount}
              setShowCapacity={setShowCapacity}
              setImgUrl={setImgUrl} setSchemaUrl={setSchemaUrl}
              arr={
                item.id === 1
                  ? filterPlaceData
                  : item.id === 2
                    ? filterObjectData
                    : fishingFilterData
              }
            />
          ))
        )}
      </div>
      {modalType === 1 && (
        <>
          <CreateSimilarFilters />
          <PropageteFilter />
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
      <DatePicker
        singleItem
        title="Вместимость"
        setShow={setShowCapacity}
        show={showCapacity}
        data={capacityCountData}
        setPickerValue={setCapacityCount}
        pickerValue={capacityCount}
        buttonTitle="Применить"
      />
    </>
  );
};

export default Filter;
