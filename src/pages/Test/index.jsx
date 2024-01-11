import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import React, { useEffect, useState } from 'react';

import DraggableModal from '../../components/draggable-modal';
import FishingMenu from '../../components/fishing-menu';
import { Icon } from '../../components/Icon';
import PriceMenu from '../../components/price-menu';
import { appealsPage } from '../../constants/Component';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';

import { location } from './../../reducers/location/index';

export const Test = () => {
  const [dataPickerId, setDataPickerId] = useState(0);
  const [show,setShow ] = useState(false);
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

  

  

  

  

  const [modalType, setModalType] = useState('fish');






  
  return (
    <div className="global-container">
      <main>
      <div className='flex flex-column '>
      <button onClick={()=>modal(1)}>рыбалка</button>
        <button onClick={()=>modal(2)}>отдых</button>
        <button onClick={()=>modal(3)}>услуги</button>
      </div>
        
        <DraggableModal show={show} onClose={() => setShow(false)}>
         
        </DraggableModal>
      </main>
    </div>
  );
};
