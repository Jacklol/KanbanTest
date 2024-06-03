import React, { useContext, useLayoutEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { getProfile } from '../../../actions/profile';
import { TypesIcon } from '../../../types/TypesIcon';
import { Icon } from '../../shared';
import { px } from '../../utils';
import { bookingContext } from '../context';
import { Header } from '../shared/header';

export const AccessReservation = () => {
  const [urlLogoImage, setUrlLogoImage] = useState(null);
  const [objectId, setObjectId] = useState(null);
  const [isUserOwnerObject, setIsUserOwnerObject] = useState(null);
  const [userId, setUserId] = useState(null);
  const dispatch = useDispatch();
  const { data } = useContext(bookingContext);

  useLayoutEffect(() => {
    dispatch(getProfile()).then(res => setUserId(res.payload.data.id));

    const { id, createdById, EventAttachment: objectIconsArray } = data?.object?.value?.data ?? {};

    if (objectIconsArray) {
      const image = objectIconsArray.find(item => item.type === 'LOGO');
      setUrlLogoImage(image?.imageUrl ?? null);
    }

    setObjectId(id);
    setIsUserOwnerObject(createdById === userId);
  }, [userId, urlLogoImage, objectId]);
  return (
    <>
      <Header urlLogoImage={urlLogoImage} objectId={objectId} />
      <main>
        <div>
          <h1 style={{ fontSize: px(32) }}>Принципы ловли рыбы</h1>
          <div>
            <Icon type={TypesIcon.RELAX} viewBox="0 0 50 50" width={px(50)} height={px(50)} />
          </div>
        </div>
      </main>
    </>
  );
};
