import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { px } from '@utils';
import { useBooking } from '../../hooks';
import { Header } from '../../shared/header';

export const DescriptionPage = () => {
  const { pathname } = useLocation();
  const {
    data: { object },
  } = useBooking();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <main>
      <Header />
      <div style={{ paddingLeft: px(15), paddingRight: px(15) }}>
        <h1
          className="font-light"
          style={{
            marginTop: px(33),
            marginBottom: px(30),
            fontSize: px(32),
            textAlign: 'left',
          }}
        >
          Описание
        </h1>
        <p
          style={{
            fontSize: px(20),
            marginBottom: px(10),
            lineHeight: px(27),
            fontWeight: 400,
          }}
        >
          Описание. Тарифы и Цены
        </p>
        <p
          className="font-light"
          style={{
            fontSize: px(15),
            lineHeight: px(20),
            fontWeight: 300,
            whiteSpace: 'pre-wrap',
          }}
        >
          {object?.description}
        </p>
      </div>
    </main>
  );
};

export default DescriptionPage;
