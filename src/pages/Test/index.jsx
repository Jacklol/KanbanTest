import React, { useState } from 'react';
import DraggableModal from '../../components/draggable-modal';
import { RegistrationCardModal } from '../../components/registration-card-modal';
import PhoneInput from '../../components/phoneInput';
import { Navigation, Pagination, Scrollbar } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export const Test = () => {
  const [show, setShow] = useState(false);
  const [phone, setPhone] = useState('+75297776655');

  return (
    <div className='global-container'>
      <main>
        <DraggableModal show={show} onClose={setShow}>
          <RegistrationCardModal />
        </DraggableModal>


          {/*<FooterSlider/>*/}
      </main>

      {/*<PhoneInput handleChangePhone={(e)=>setPhone(e.target.value)} phone={phone} setPhone={setPhone}/>*/}
      <button onClick={() => setShow(true)}>open modal</button>
    </div>
  );
};
