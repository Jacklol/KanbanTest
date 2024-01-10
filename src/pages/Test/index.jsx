import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import React, { useEffect, useState } from 'react';

import { Button, Checkbox, DropdownList, FooterDropdown, RoundedButton } from '../../components';
import DraggableModal from '../../components/draggable-modal';
import FishingMenu from '../../components/fishing-menu';
import { Icon } from '../../components/Icon';
import PriceMenu from '../../components/price-menu';
import { appealsPage } from '../../constants/Component';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';

export const Test = () => {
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

  const options = [
    { id: 1, value: 'option1', label: 'Option 1' },
    { id: 2, value: 'option2', label: 'Option 2' },
    { id: 3, value: 'option3', label: 'Option 3' },
  ];

  const labels = [
    { id: 1, label: 'Имя карты', value: 'Classic' },
    { id: 2, label: 'Статус карты', value: '10%' },
    { id: 3, label: 'Срок действия', value: 'Бессрочно' },
    { id: 4, label: 'Условия получения', value: '5000.00' },
    { id: 5, label: 'Где применяется', value: 'icon', option: options },
    { id: 6, label: 'Соглашение', value: 'icon', option: options },
    { id: 7, label: 'Регламент использования', value: 'icon', option: options },
  ];
  const [isShow, setIsShow] = useState(false);

  const objectDropdownList = [
    { id: 1, title: '1' },
    { id: 2, title: '2' },
    { id: 3, title: '3' },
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
