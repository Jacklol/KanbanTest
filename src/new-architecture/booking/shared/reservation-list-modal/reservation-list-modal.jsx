import bgBlue from '@assets/images/bg-blue.jpg';
import React, { useMemo } from 'react';

import {
  AlcoveIcon,
  ShoreIcon,
} from '../../../profile/offers/components/fishing-menu/components/sector/icons';
import { Modal } from '../../../shared';
import { px } from '../../../utils';
import testAvatarImage from '../clock/assets/test-avatar.jpg';
import { ReservationList } from '../reservation-list/reservation-list';

export const ReservationListModal = props => {
  const reservations = useMemo(
    () => [
      {
        id: 1,
        startDate: new Date(2024, 5, 26, 1),
        endDate: new Date(2024, 5, 26, 11),
        avatar: testAvatarImage,
        name: 'Джонни Кольт',
        location: 'Франция, Марсель',
        sector: {
          id: 768,
          number: '12A',
          type: 'беседка',
          icon: <AlcoveIcon style={{ width: px(34), color: '#fff', opacity: 0.8 }} />,
        },
      },
      {
        id: 2,
        startDate: new Date(2024, 5, 26, 8),
        endDate: new Date(2024, 5, 26, 13),
        name: 'Александр Белый',
        location: 'Россия, Москва',
        sector: {
          id: 769,
          number: '8',
          icon: <ShoreIcon style={{ width: px(30), color: '#fff', opacity: 0.8 }} />,
        },
      },
    ],
    [],
  );

  return (
    <Modal {...props}>
      <img
        src={bgBlue}
        alt="bg-blue"
        style={{
          width: px(320),
          height: '100%',
          position: 'fixed',
          zIndex: -1,
        }}
      />
      <div
        style={{
          paddingLeft: px(15),
          paddingRight: px(15),
          paddingTop: px(23),
        }}
      >
        <ReservationList
          reservations={reservations}
          horizontal={false}
          onReservationClick={reservation => {
            console.log('CLICKED ON RESERVATION', reservation);
          }}
        />
      </div>
    </Modal>
  );
};

export default ReservationListModal;
