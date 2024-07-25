import React from 'react';
import { useNavigate } from 'react-router-dom';
import { px } from '@utils';
import bgBlue from '@assets/images/bg-blue.jpg';
import { DraggableModal } from '../../shared/modal';
import { ClosePopupLine } from '@assets/svgs/close-popup-line';

export const BookingMenu = () => {
  const navigate = useNavigate();
  return (
    <main style={{ background: 'none' }}>
      <DraggableModal
        show
        isShowClosePopupLine={false}
        onClose={() => {
          // navigate(`/booking/${object?.id}/filter`);
        }}
      >
        <div>
          <ClosePopupLine
            style={{
              paddingTop: px(10),
              paddingBottom: px(0),
              height: px(0),
            }}
          />
          <div
            style={{
              position: 'fixed',
              width: px(320),
              height: '100dvh',
              backgroundImage: `url(${bgBlue})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: '100dvw 100dvh',
              zIndex: -1,
            }}
          />
        </div>
        123
      </DraggableModal>
    </main>
  );
};
export default BookingMenu;
