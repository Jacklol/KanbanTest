import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { px } from '@utils';
import { useBooking } from '../../hooks';
import { Header } from '../../shared/header';

export const TermsAndConditions = () => {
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
          style={{
            marginTop: px(33),
            marginBottom: px(30),
            fontSize: px(32),
            fontWeight: 300,
          }}
        >
          Условия и Правила
        </h1>
        <p
          style={{
            fontSize: px(15),
            fontWeight: 300,
          }}
        >
          {object?.EventContact?.termsAndRules}
        </p>
      </div>
    </main>
  );
};
