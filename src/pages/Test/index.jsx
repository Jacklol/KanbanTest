import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import React, { useEffect, useState } from 'react';

import { Button, Checkbox, DatePicker, DropdownList, FooterDropdown, RoundedButton } from '../../components';
import DraggableModal from '../../components/draggable-modal';
import FishingMenu from '../../components/fishing-menu';
import { Icon } from '../../components/Icon';
import PriceMenu from '../../components/price-menu';
import { appealsPage } from '../../constants/Component';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';

export const Test = () => {
<<<<<<< HEAD
  const [dataPickerFilters, setDataPickerFilters] = useState({
    freeZone: '0',
    capacity: '0',
    sleepingPlace: '0',
    hotel: '0',
    capacityObject: '0',
    bedObject: '0',
    propagateIntervalStarts: '1',
    propagateIntervalEnds: '100',
  });
  useEffect(() => {
    console.log('dataPickerFilters', dataPickerFilters);
  }, [dataPickerFilters]);
  const [show, setShow] = useState(false);
  const [phone, setPhone] = useState('+75297776655');
=======
  const [dataPickerId, setDataPickerId] = useState(0);
  const [setShow, show] = useState(false);
  const [date, setDate] = useState({
    free: {
      free: '1',
    },
    noLimit: {
      interest: '1',
    },
    limit: {
      interest: '1',
    },
>>>>>>> develop

    assistant: {
      assistant: '1',
    },
  });
  const onchangeValue = value => {
    console.log(value, 'value');
    if (dataPickerId === 0) {
      setDate({
        ...date,
        free: value,
      });
    } else if (dataPickerId === 1) {
      setDate({
        ...date,
        noLimit: value,
      });
    } else if (dataPickerId === 2) {
      setDate({
        ...date,
        limit: value,
      });
    } else {
      setDate({
        ...date,
        assistant: value,
      });
    }
  };

  const test = [
    {
      singleItem: true,
      title: 'Поймал - отпусти',
      data: ['1', '2'],
      setPickerValue: onchangeValue,
      pickerValue: date?.free,
    },
    {
      singleItem: true,
      title: 'Без нормы вылова',
      data: ['1', '2'],
      setPickerValue: onchangeValue,
      pickerValue: date?.noLimit,
    },
    {
      singleItem: true,
      title: 'С нормой вылова',
      data: ['1', '2'],
      setPickerValue: onchangeValue,
      pickerValue: date?.limit,
    },
    {
      singleItem: true,
      title: 'Помощник (1 чел.)',
      data: ['1', '2'],
      setPickerValue: onchangeValue,
      pickerValue: date?.assistant,
    },
  ];

  const [selectedOptionsObjectFilters, setSelectedOptionsObjectFilters] = useState({
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [''],
    8: [],
    9: [],
    10: [],
    11: [],
    12: [],
  });

  const [selectedObjectFiltersRest, setSelectedObjectFiltersRest] = useState({
    1: [],
    2: [''],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [],
    8: [],
    9: [],
    10: [],
    11: [],
  });

  const [selectedObjectFiltersService, setSelectedObjectFiltersService] = useState({
    1: [],
    2: [''],
    3: [''],
  });

  const [postData, setPostData] = useState({
    number: '',
    name: '',
    description: '',
    place: {
      freeZone: selectedOptionsObjectFilters[1].includes('free') || false,
      brige: selectedOptionsObjectFilters[1].includes('bridge'),
      pontoon: selectedOptionsObjectFilters[1].includes('pontoon'),
      english: selectedOptionsObjectFilters[1].includes('english'),
      wild: selectedOptionsObjectFilters[1].includes('wild') || false,
    },
    landscape: [],
    conditions: [],
    objects: [],
    objectType: {},
    conveniences: [],
    fishingType: '',
    discipline: [],
    direction: [],
    additionalConditions: [],
    fishType: [],
    aquazone: [],
    forRest: [],
    services: [],
    locationId: '',
  });

  useEffect(() => {
    setPostData({
      ...postData,
      number: '',
      name: '',
      description: '',
      place: {
        freeZone: selectedOptionsObjectFilters[1].includes('free'),
        brige: selectedOptionsObjectFilters[1].includes('bridge'),
        pontoon: selectedOptionsObjectFilters[1].includes('pontoon'),
        english: selectedOptionsObjectFilters[1].includes('english'),
        wild: selectedOptionsObjectFilters[1].includes('wild'),
      },
      landscape: [].concat(
        selectedOptionsObjectFilters[2],
        selectedObjectFiltersRest[4],
        selectedObjectFiltersRest[7],
      ),
      conditions: selectedOptionsObjectFilters[3],
      objects: selectedOptionsObjectFilters[4],
      objectType: {
        opened: selectedOptionsObjectFilters[5].includes('opened'),
        closed: selectedOptionsObjectFilters[5].includes('closed'),
      },
      conveniences: selectedOptionsObjectFilters[6],
      fishingType: selectedOptionsObjectFilters[7],
      discipline: selectedOptionsObjectFilters[8],
      direction: selectedOptionsObjectFilters[9],
      additionalConditions: [],
      fishType: [],
      aquazone: [],
      forRest: [],
      services: [],
      locationId: '',
    });
  }, [selectedOptionsObjectFilters, selectedObjectFiltersService, selectedObjectFiltersRest]);

  const [modalType, setModalType] = useState('fish');

  const modal = type => {
    setIsShow(true);
    setModalType(type);
  };
  return (
    <div className="global-container">
      <main>
        <div className="flex-column flex ">
          <button onClick={() => modal(1)}>рыбалка</button>
          <button onClick={() => modal(2)}>отдых</button>
          <button onClick={() => modal(3)}>услуги</button>
        </div>

        <DraggableModal show={isShow} onClose={() => setIsShow(false)}>
          <FishingMenu
            selectedObjectFiltersService={selectedObjectFiltersService}
            setSelectedObjectFiltersService={setSelectedObjectFiltersService}
            selectedObjectFiltersRest={selectedObjectFiltersRest}
            setSelectedObjectFiltersRest={setSelectedObjectFiltersRest}
            selectedOptionsObjectFilters={selectedOptionsObjectFilters}
            setSelectedOptionsObjectFilters={setSelectedOptionsObjectFilters}
            modalType={modalType}
            objectDropdownList={objectDropdownList}
            date={dataPickerFilters}
            setDate={setDataPickerFilters}
          />
        </DraggableModal>
      </main>
    </div>
  );
};
