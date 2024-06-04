import Elips from '@assets/images/elips.png';
import React, { useContext, useLayoutEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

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
  const { data } = useContext(bookingContext);

  console.log(data);

  return (
    <main>
      <Header urlLogoImage={urlLogoImage} objectId={objectId} />
      <h1>Условия и Правила</h1>
    </main>
  );
};
