import { useState } from 'react';
import DraggableModal from '../../components/draggable-modal';
import { RegistrationCardModal } from '../../components/registration-card-modal';

export const Test = () => {
  const [show, setShow] = useState(false);

  return (
    <div className='global-container'>
      <main>
        <DraggableModal show={show} onClose={setShow}>
          <RegistrationCardModal />
        </DraggableModal>
      </main>

      <button onClick={() => setShow(true)}>open modal</button>
    </div>
  );
};
