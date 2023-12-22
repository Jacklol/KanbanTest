import React, { useRef } from 'react';
import { useSelector } from 'react-redux';

import { selectModals } from '@/selectors/modals';
import { Modal } from './Modal/modal';



export const Modals = () => {
    const modals = useSelector(selectModals);
    const ref = useRef(null);
    const modalHeight = ref.current?.offsetHeight || 0;
    const modalWidth = ref.current?.offsetWidth || 0;

    if (modals?.length === 0) {
        return null;
    }

    return (
        <div
        className='fixed left-0 top-0 flex items-center justify-center z-10 w-full h-full bg-red'
            ref={ref}
            height={modalHeight}
            width={modalWidth}
      
        >
            {modals?.map(({
                id,
                ...modal
            }) => (
                <Modal
                    key={id}
                    id={id}
                    {...modal}
                />
            ))}
        </div>
    );
};

export default Modals