import React from 'react';

import { px } from '../../../../utils';

export const SubscriptionCooperationTitle = props => {
  const { title, description } = props;
  return (
    <div>
      {' '}
      <p style={{ fontSize: px(32), lineHeight: px(43) }}>{title}</p>
      <p
        className="font-[400]"
        style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(10) }}
      >
        {description}
      </p>
    </div>
  );
};

export default SubscriptionCooperationTitle;
