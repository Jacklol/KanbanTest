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
      <Header style={{ position: 'fixed', top: 0 }} topMargin={0} topPadding={10} />
      <div
        style={{
          paddingLeft: px(15),
          paddingRight: px(15),
          paddingTop: px(60),
          paddingBottom: px(60),
        }}
      >
        <h1
          className="font-light"
          style={{
            marginTop: px(33),
            marginBottom: px(30),
            fontSize: px(32),
          }}
        >
          Условия и Правила
        </h1>
        <p
          className="font-light"
          style={{
            whiteSpace: 'pre-wrap',
            paddingLeft: px(1),
            fontSize: px(15),
            lineHeight: px(18),
          }}
        >
          {object?.EventContact?.termsAndRules}
        </p>
      </div>
    </main>
  );
};
