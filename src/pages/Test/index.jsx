import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import React, { useState } from 'react';

import { Button, Checkbox, DatePicker, DropdownList, FooterDropdown, RoundedButton } from '../../components';
import DraggableModal from '../../components/draggable-modal';
import { Icon } from '../../components/Icon';
import PriceMenu from '../../components/price-menu';
import { appealsPage } from '../../constants/Component';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';
import FishingMenu from '../../components/fishing-menu';

export const Test = () => {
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


  return (
    <div className="global-container">
      <main>
        <button onClick={() => setShow(true)}>fvrggbthn</button>
        <DatePicker
          singleItem
          title="Ntcn"
          show={show}
          setShow={setShow}
          data={{limit: ['1', '2', '3', '4']}}
          setPickerValue={onchangeValue}
          pickerValue={test?.[0]?.pickerValue}
          buttonTitle="Применить"
        />
      </main>
    </div>
  );
};
