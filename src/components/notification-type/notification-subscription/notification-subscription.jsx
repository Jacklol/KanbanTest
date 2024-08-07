import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

import { addActiveObjectId, addActiveType } from '../../../actions/auth';
import { px } from '../../../constants/Px';

export const NotificationSubscription = ({ item }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="flex w-full flex-col items-start justify-start">
      <p className="w-full break-words">{item?.body.message}</p>
      <div style={{ fontSize: px(20), lineHeight: px(26) }}>
        <p
          aria-hidden
          className="cursor-pointer text-[#0A84FE] underline"
          onClick={async () => {
            await dispatch(addActiveObjectId({ id: item?.body?.entityId }));
            await dispatch(addActiveType({ activeType: item?.body?.entityType.toLowerCase() }));
            navigate(`/subscriptions`);
          }}
          style={{ display: 'inline', marginLeft: px(5) }}
        >
          Ок
        </p>
      </div>
    </div>
  );
};
export default NotificationSubscription;
