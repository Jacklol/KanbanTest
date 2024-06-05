import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

import { px } from '../../utils';
import { bookingContext } from '../context';
import { Header } from '../shared/header';

export const TermsAndConditions = () => {
  const navigate = useNavigate();
  const { data } = useContext(bookingContext);
  const { id, termsAndRules } = data?.object?.value?.data?.EventContact ?? {};
  return (
    <main>
      <Header
        backHandler={() => {
          navigate(`/booking/${id}/access-reservation`);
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
          {termsAndRules}
        </p>
      </div>
    </main>
  );
};
