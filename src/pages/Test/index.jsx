import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import React, { useEffect, useState } from 'react';

import {
  Button,
  Checkbox,
  DatePicker,
  DropdownList,
  FooterDropdown,
  RoundedButton,
} from '../../components';
import { DraggableModal } from '../../components/draggable-modal';
import { FishingMenu } from '../../components/fishing-menu';
import { Icon } from '../../components/Icon';
import { PriceMenu } from '../../components/price-menu';
import { appealsPage } from '../../constants/Component';
import { px } from '../../constants/Px';
import { location } from '../../reducers/location/index';
import { TypesIcon } from '../../types/TypesIcon';
import { Modal } from '../../new-architecture/shared';

export const Test = () => {
  const [locationsNameId, setLocationsNameId] = useState({ title: '', id: '' });

  const [dataPickerFilters, setDataPickerFilters] = useState({
    freeZone: '0',
    capacity: '0',
    sleepingPlace: '0',
    hotel: '0',
    capacityObject: '0',
    bedObject: '0',
    sectorShoreSide: '',
    sectorShoreNumber: '',
    sectorShoreLetter: '',
    intervalStartingFromNumber: '1',
    intervalEndsFromNumber: '100',
    similarSector: '0',
  });
  const [isShow, setIsShow] = useState(false);
  const [phone, setPhone] = useState('+75297776655');
  const [schemaUrl, setSchemaUrl] = useState('');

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
      bridge: selectedOptionsObjectFilters[1].includes('bridge'),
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
        bridge: selectedOptionsObjectFilters[1].includes('bridge'),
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
  const objectDropdownList = [
    { id: 1, title: '1' },
    { id: 2, title: '2' },
    { id: 3, title: '3' },
  ];

  const [modalType, setModalType] = useState('fish');
  const modal = type => {
    setIsShow(true);
    setModalType(type);
  };
  const similarSector = ['12', 'Л12M', 'П1S'];
  return (
    <div className="global-container">
      <main>
        <div className="flex-column flex ">
          <button aria-hidden type="button" onClick={() => modal(1)}>
            рыбалка
          </button>
          <button aria-hidden type="button" onClick={() => modal(2)}>
            отдых
          </button>
          <button aria-hidden type="button" onClick={() => modal(3)}>
            услуги
          </button>
        </div>
        <Modal isOpen={isShow} onClose={() => setIsShow(false)}>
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
            setLocationsNameId={setLocationsNameId}
            setSchemaUrl={setSchemaUrl}
            similarSector={similarSector}
          />
        </Modal>
      </main>
    </div>
  );
};
