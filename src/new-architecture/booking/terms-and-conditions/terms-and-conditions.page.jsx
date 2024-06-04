import Elips from '@assets/images/elips.png';
import React, { useContext, useLayoutEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import { getProfile } from '../../../actions/profile';
import { TypesIcon } from '../../../types/TypesIcon';
import { Icon } from '../../shared';
import { px } from '../../utils';
import { bookingContext } from '../context';
import { Header } from '../shared/header';

export const TermsAndConditions = () => {
  const [urlLogoImage, setUrlLogoImage] = useState(null);
  const [objectId, setObjectId] = useState(null);
  const [isUserOwnerObject, setIsUserOwnerObject] = useState(null);
  const [userId, setUserId] = useState(null);
  const [inputValue, setInputValue] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data } = useContext(bookingContext);
  const { id, termsAndRules } = data?.object?.value?.data?.EventContact ?? {};
  return (
    <main>
      <Header
        urlLogoImage={urlLogoImage}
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
