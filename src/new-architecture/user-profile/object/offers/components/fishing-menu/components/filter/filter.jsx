import React, { useContext, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getSections, sectionPost } from '../../../../../../../../actions/section';
import { AvatarFilter } from '../../../../../../../../components/avatar-filter';
import { Button } from '../../../../../../../../components/button';
import { CreateSimilarFilters } from '../../../../../../../../components/create-similar-filters';
import { DatePicker } from '../../../../../../../../components/date-picker';
import { FiltersFilterFishing } from '../../../../../../../../components/filters-filter-fishing';
import { FiltersFilterRest } from '../../../../../../../../components/filters-filter-rest';
import { FiltersFilterService } from '../../../../../../../../components/filters-filter-service';
import { Modal } from '../../../../../../../../components/Modal/modal';
import { PropagateFilter } from '../../../../../../../../components/propagate-filter';
import { StateContext } from '../../../../../../../../components/state-provider';
import {
  bedObjectCountData,
  capacityCountData,
  capacityObjectCountData,
  filterObjectData,
  filterPlaceData,
  fishingFilterData,
  freeZoneCountData,
  hotelCountData,
  menuObjectFiltersData,
  sleepingPlaceCountData,
} from '../../../../../../../../constants/Component';
import {
  alphabet,
  assistantData,
  sectorData,
} from '../../../../../../../../constants/Component/date-picker';
import { createObjectDram } from '../../../../../../../../constants/Function';
import {
  sectionsNumbersSelector,
  sectionsSelector,
} from '../../../../../../../../selectors/section';
import { px } from '../../../../../../../utils';
import { Sector } from '../sector';

export const Filter = ({ sector: defaultSector }) => {
  const [sectorFields, setSectorFields] = useState({
    number: defaultSector?.number,
    type: defaultSector?.type,
  });

  // const [showModal, setShowModal] = useState(false);
  // const [save, setSave] = useState(false);
  // const [scrollIndex, setScrollIndex] = useState([1]);
  // const [isShowAllFilters, setIsShowAllFilters] = useState(0);
  // const { scrollRef } = useContext(StateContext);
  // const dispatch = useDispatch();
  // const [saveRest, setSaveRest] = useState(false);
  // const [scrollIndexRest, setScrollIndexRest] = useState([1]);
  // const [scrollIndexService, setScrollIndexService] = useState([1]);
  // const [show, setShow] = useState(false);
  // const [dataPickerId, setDataPickerId] = useState(0);
  // const sectionsNumber = useSelector(sectionsNumbersSelector);
  // const sections = useSelector(sectionsSelector);

  console.log('SECTOR FIELDS', sectorFields);

  // const [oneSelectedOption, setOneSelectedOption] = useState({
  //   1: [],
  //   5: [],
  // });
  // const [oneSelectedOptionRest, setOneSelectedOptionRest] = useState({
  //   1: [],
  //   5: [],
  //   8: [],
  // });
  // const [saveService, setSaveService] = useState(false);
  // const [filterRadiobutton, setFilterRadiobutton] = useState([]);
  // useEffect(() => {
  //   if (isShowAllFilters !== 0) {
  //     if (save && scrollRef.current) {
  //       scrollRef.current.scrollIntoView({ behavior: 'smooth' });
  //     }
  //   }
  // }, [save, scrollRef.current]);

  // const scrollToBlock = () => {
  //   setSave(true);
  //   if (
  //     scrollIndex.includes(8) ||
  //     scrollIndex.includes(9) ||
  //     scrollIndex.includes(10) ||
  //     scrollIndex.includes(11) ||
  //     scrollIndex.includes(12)
  //   ) {
  //     setIsShowAllFilters(3);
  //   }
  //   if (
  //     scrollIndex.includes(4) ||
  //     scrollIndex.includes(5) ||
  //     scrollIndex.includes(6) ||
  //     scrollIndex.includes(7)
  //   ) {
  //     setIsShowAllFilters(2);
  //   }
  //   if (scrollIndex.includes(1) || scrollIndex.includes(2) || scrollIndex.includes(3)) {
  //     setIsShowAllFilters(1);
  //   }
  //   if (scrollIndex.length === 12) {
  //     setIsShowAllFilters(1);
  //   }
  //   if (scrollIndex.length === 0) {
  //     setIsShowAllFilters(0);
  //   }
  // };

  // const sendData = () => {
  //   console.log('modalType:', modalType);
  //   if (modalType === 1) {
  //     scrollToBlock();
  //   }

  //   if (
  //     (save && scrollIndex.length === 0) ||
  //     (saveRest && scrollIndexRest.length === 0) ||
  //     (saveRest && scrollIndexService.length === 0)
  //   ) {
  //     dispatch(sectionPost(formData));
  //   }
  // };

  // if (modalType === 2) {
  //   setSaveRest(true);
  // }

  // if (modalType === 3) {
  //   setSaveService(true);
  // }

  // const shouldDispatchSectionPost =
  //   (save && scrollIndex.length === 0) ||
  //   (saveRest && scrollIndexRest.length === 0) ||
  //   (saveService && scrollIndexService.length === 0);

  // if (shouldDispatchSectionPost) {
  //   dispatch(sectionPost(formData));
  //   setShowFilters(false);
  // }
  // // const updateData = () => {
  // //   dispatch(sectionUpdate(formData));
  // //   setShowFilters(false);
  // // };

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
  //       intervalStartingFromNumber: value?.intervalStartingFromNumber,
  //     });
  //   }
  //   if (dataPickerId === 7) {
  //     setDate({
  //       ...date,
  //       intervalEndsFromNumber: value?.intervalEndsFromNumber,
  //     });
  //   }
  //   if (dataPickerId === 8) {
  //     setDate({
  //       ...date,
  //       sectorShoreSide: value?.sectorShoreSide,
  //       sectorShoreNumber: value?.sectorShoreNumber,
  //       sectorShoreLetter: value?.sectorShoreLetter,
  //     });
  //   }
  //   if (dataPickerId === 9) {
  //     setDate({
  //       ...date,
  //       similarSector: value?.similarSector,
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
  //     data: createObjectDram(
  //       ['intervalStartingFromNumber'],
  //       assistantData?.assistant
  //         .filter(item => Number(item) <= Number(date?.intervalEndsFromNumber))
  //         .map(mappedItem => mappedItem.toString()),
  //     ),
  //     pickerValue: date,
  //   },
  //   {
  //     pickerId: '7',
  //     title: 'Конец от номера',
  //     data: createObjectDram(
  //       ['intervalEndsFromNumber'],
  //       assistantData?.assistant
  //         .filter(item => Number(item) >= Number(date?.intervalStartingFromNumber))
  //         .map(mappedItem => mappedItem.toString()),
  //     ),
  //     pickerValue: date,
  //   },
  //   {
  //     pickerId: '8',
  //     title: 'Номер сектора',
  //     data: createObjectDram(
  //       ['sectorShoreSide', 'sectorShoreNumber', 'sectorShoreLetter'],
  //       sectorData?.sectorSide,
  //       assistantData?.assistant,
  //       alphabet?.letters,
  //     ),
  //     pickerValue: date,
  //   },
  //   {
  //     pickerId: '9',
  //     title: 'Похожие сектора',
  //     data: createObjectDram(['similarSector'], sectionsNumber),
  //     pickerValue: date,
  //   },
  // ];
  // const sectorValue = useMemo(() => {
  //   if (
  //     dataPickersFilters[8]?.pickerValue.sectorShoreSide === '' &&
  //     dataPickersFilters[8]?.pickerValue.sectorShoreNumber === '' &&
  //     dataPickersFilters[8]?.pickerValue.sectorShoreLetter === ''
  //   ) {
  //     return '0';
  //   }
  //   return `${dataPickersFilters[8]?.pickerValue.sectorShoreSide}${dataPickersFilters[8]?.pickerValue.sectorShoreNumber}${dataPickersFilters[8]?.pickerValue.sectorShoreLetter}`;
  // }, [
  //   dataPickersFilters[8]?.pickerValue.sectorShoreSide,
  //   dataPickersFilters[8]?.pickerValue.sectorShoreNumber,
  //   dataPickersFilters[8]?.pickerValue.sectorShoreLetter,
  // ]);

  // useEffect(() => {
  //   dispatch(getSections({ id }));
  // }, []);

  return (
    <>
      <div
        className="flex justify-center"
        style={{
          marginTop: px(20),
          marginBottom: px(20),
        }}
      >
        <Sector sector={sectorFields} />
      </div>
      <p className="font-light" style={{ fontSize: px(32), lineHeight: px(43) }}>
        Фильтр
      </p>
      <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
        Создайте Условия и Описание
      </p>
      {sectorFields?.type === 'FISHING' && (
        <div
          className="flex-column flex"
          style={{ marginTop: px(25), gap: px(15), marginBottom: px(37.9) }}
        >
          <div className="flex flex-row items-center justify-between">
            <p className="font-normal opacity-50" style={{ fontSize: px(20), lineHeight: px(26) }}>
              Сектор
            </p>
            {sectorFields?.number !== null && (
              <p
                aria-hidden
                onClick={() => setSectorFields({ ...sectorFields, number: undefined })}
                className="cursor-pointer font-normal text-[#0A84FE]"
                style={{ fontSize: px(15), lineHeight: px(20) }}
              >
                Сбросить
              </p>
            )}
          </div>
          <div className="flex flex-row items-center">
            <p
              className="font-normal"
              style={{ fontSize: px(20), lineHeight: px(26), marginRight: px(34) }}
            >
              Номер
            </p>
            <p
              aria-hidden
              onClick={() => {
                // setDataPickerId(8);
                // setShow(true);
              }}
              className="cursor-pointer font-normal text-[#0A84FE]"
              style={{ fontSize: px(15), lineHeight: px(20) }}
            >
              {sectorFields?.number || 0}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Filter;
