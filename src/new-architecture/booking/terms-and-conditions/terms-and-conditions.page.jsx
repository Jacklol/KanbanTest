import React from 'react';
import { useNavigate } from 'react-router-dom';

import { px } from '../../utils';
import { useBooking } from '../hooks';
import { Header } from '../shared/header';

export const TermsAndConditions = () => {
  const navigate = useNavigate();

  const {
    data: { object },
  } = useBooking();

  return (
    <main>
      <Header
        backHandler={() => {
          navigate(`/booking/${object?.id}/access-reservation`);
        }}
      />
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
