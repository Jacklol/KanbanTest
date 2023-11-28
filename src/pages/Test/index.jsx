import React, { useState } from 'react';
import DraggableModal from '../../components/draggable-modal';
import { RegistrationCardModal } from '../../components/registration-card-modal';
import PhoneInput from '../../components/phoneInput';
import { Navigation, Pagination, Scrollbar } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import FooterDropdown from '../../components/footer-dropdown';
import { px } from '../../constants/Px';


export const Test = () => {
  const [show, setShow] = useState(false);
  const [phone, setPhone] = useState('+75297776655');

  const options =[{ id: 1, value: 'option1', label: 'Option 1',  },
    { id: 2, value: 'option2', label: 'Option 2',  },
    { id: 3, value: 'option3', label: 'Option 3', }]

  const labels = [
    {id:1, label:'Имя карты',value:'Classic'},
    {id:2, label:'Статус карты',value:'10%'},
    {id:3, label:'Срок действия',value:'Бессрочно'},
    {id:4, label:'Условия получения',value:'5000.00'},
    {id:5, label:'Где применяется',value:'icon',option:options},
    {id:6, label:'Соглашение',value:'icon',option:options},
    {id:7, label:'Регламент использования',value:'icon',option:options},
  ]

  return (
    <div className='global-container'>
      <main>




      </main>



    </div>
  );
};
