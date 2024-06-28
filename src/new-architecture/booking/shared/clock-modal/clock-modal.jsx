import bgBlue from '@assets/images/bg-blue.jpg';
import React, { useCallback, useMemo } from 'react';

import { Modal } from '../../../shared';
import { px } from '../../../utils';
import { Clock } from '../clock';
import testAvatarImage from '../clock/assets/test-avatar.jpg';

export const ClockModal = props => {
  const handlePinClick = useCallback(
    pin => console.log('RESERVATIONS CLICKED', pin.reservations),
    [],
  );

  const [reservations, date] = useMemo(
    () => [
      [
        {
          id: 1,
          startDate: new Date(2024, 5, 26, 1),
          endDate: new Date(2024, 5, 26, 11),
          // avatar: testAvatarImage,
          name: 'Test',
          gothicPeriod: 120,
          overtimePeriod: 120,
        },
        {
          id: 2,
          startDate: new Date(2024, 5, 26, 8),
          endDate: new Date(2024, 5, 26, 13),
          name: 'Test',
          avatar: testAvatarImage,
        },
      ],
      new Date(2024, 5, 26),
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
        <Clock
          date={date}
          single
          hourOvertimePayment={700}
          reservations={reservations}
          onPinClick={handlePinClick}
        />
        <div
          style={{
            marginTop: px(30),
          }}
        >
          <Clock
            date={date}
            hourOvertimePayment={700}
            reservations={reservations}
            onPinClick={handlePinClick}
          />
        </div>
      </div>
    </Modal>
  );
};

export default ClockModal;
