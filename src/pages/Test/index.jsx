import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import React, { useState } from 'react';

import { Button, Checkbox, DropdownList, FooterDropdown, RoundedButton } from '../../components';
import DraggableModal from '../../components/draggable-modal';
import { Icon } from '../../components/Icon';
import PriceMenu from '../../components/price-menu';
import { appealsPage } from '../../constants/Component';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';
import FishingMenu from '../../components/fishing-menu';

export const Test = () => {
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


  return (
    <div className="global-container">
      <main>
        <button onClick={() => setIsShow(true)}>fvrggbthn</button>
        <DraggableModal show={isShow} onClose={() => setIsShow(false)}>
         <FishingMenu objectDropdownList={objectDropdownList}/>
        </DraggableModal>
      </main>
    </div>
  );
};
