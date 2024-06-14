import bgBlue from '@assets/images/bg-blue.jpg';
import { px } from '@utils';
import React from 'react';

export const Tiket = () => {
  console.log(123);
  return (
    <main>
      <div
        style={{
          backgroundImage: `url(${bgBlue})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100% auto',
          backgroundPosition: 'center top',
          backgroundAttachment: 'fixed',
          minHeight: px(568),
        }}
      >
        <div>Tiket</div>
      </div>
    </main>
  );
};

export default Tiket;
