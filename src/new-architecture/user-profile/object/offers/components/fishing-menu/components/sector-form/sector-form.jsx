import React, { useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';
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
import { Picker } from '../../../../../../../shared';
import { px } from '../../../../../../../utils';
import { Sector } from '../sector';
import { CreateSimilar, Propagate, FishingFields } from './components';
import { useUserProfile } from '../../../../../../hooks';

// date
// const [dataPickerFilters, setDataPickerFilters] = useState({
//   freeZone: '2',
//   capacity: '0',
//   sleepingPlace: '0',
//   hotel: '0',
//   capacityObject: '0',
//   bedObject: '0',
//   sectorShoreSide: '',
//   sectorShoreNumber: '',
//   sectorShoreLetter: '',
//   intervalStartingFromNumber: '1',
//   intervalEndsFromNumber: '100',
//   similarSector: '0',
// });

const numberStringToArray = number => {
  let numberString = number.toString();
  const numberArray = [];

  if (numberString?.[0]?.match(/[^\d$,.]/)) {
    numberArray?.push?.(numberString?.[0]);
    numberString = numberString.slice(1);
  } else numberArray?.push?.('');

  if (numberString?.[numberString.length - 1]?.match(/[^\d$,.]/)) {
    numberArray?.push?.(numberString?.[numberString.length - 1]);
    numberString = numberString.slice(0, -1);
  } else numberArray?.push?.('');

  if (numberString?.length !== 0) {
    numberArray.splice(1, 0, numberString);
  }

  return numberArray;
};

export const SectorForm = ({ sector: defaultSector }) => {
  const {
    data: { sectorFields },
    setData: setUserProfile,
  } = useUserProfile();

  const setSectorFields = fields =>
    setUserProfile({
      sectorFields: {
        ...sectorFields,
        ...fields,
      },
    });

  const [showNumberPicker, setShowNumberPicker] = useState();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useLayoutEffect(() => {
    setUserProfile({
      sectorFields: {
        number: numberStringToArray(defaultSector?.number),
        type: defaultSector?.type,
        capacityNumber: 1,
        sleepPlaces: 1,
        objectDescription: '',
      },
    });
  }, []);

  console.log('SECTOR FIELDS', sectorFields);

  const { type, number } = sectorFields || {};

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
      {type === 'FISHING' && (
        <div
          className="flex-column flex"
          style={{ marginTop: px(25), gap: px(15), marginBottom: px(37.9) }}
        >
          <div className="flex flex-row items-center justify-between">
            <p className="font-normal opacity-50" style={{ fontSize: px(20), lineHeight: px(26) }}>
              Сектор
            </p>
            {number !== null && (
              <p
                aria-hidden
                onClick={() => setSectorFields({ number: undefined })}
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
                setShowNumberPicker(true);
              }}
              className="cursor-pointer font-normal text-[#0A84FE]"
              style={{ fontSize: px(15), lineHeight: px(20) }}
            >
              {number?.join('') || 0}
            </p>
            <Picker
              singleItem
              title="Номер сектора"
              show={showNumberPicker}
              onClose={() => setShowNumberPicker(false)}
              data={{
                sectorShoreSide: sectorData?.sectorSide,
                sectorShoreNumber: assistantData?.assistant,
                sectorShoreLetter: alphabet?.letters,
              }}
              onChange={v =>
                setSectorFields({
                  number: [v.sectorShoreSide, v.sectorShoreNumber, v.sectorShoreLetter],
                })
              }
              value={{
                sectorShoreSide: number?.[0],
                sectorShoreNumber: number?.[1],
                sectorShoreLetter: number?.[2],
              }}
              button
              isLine
            />
          </div>
        </div>
      )}
      <div style={{ paddingBottom: px(20) }}>{type === 'FISHING' && <FishingFields />}</div>

      {type === 'FISHING' && (
        <>
          <CreateSimilar />
          <Propagate />
        </>
      )}

      <div style={{ marginTop: px(20), marginBottom: px(20) }}>
        <Button
          style={{ width: '100%' }}
          fontSize={20}
          lineHeight={26}
          height={60}
          borderRadius={0}
          // onClick={sectorId ? updateData : sendData}
          onClick={() => console.log('SEND DATA')}
        >
          Сохранить
        </Button>
        <p
          aria-hidden
          className="w-full text-center font-normal text-[#FA0303]"
          style={{ fontSize: px(15), lineHeight: px(20), marginTop: px(20) }}
          onClick={() => setShowDeleteModal(true)}
        >
          Удалить
        </p>
      </div>
      {showDeleteModal && (
        <Modal
          onClose={() => setShowDeleteModal(false)}
          data={{
            title: 'Вы действительно хотите удалить',
            buttonLeftText: 'Нет',
            buttonRightText: 'Да',
          }}
        />
      )}
    </>
  );
};

export default SectorForm;
