import { DateTime } from 'luxon';
import React from 'react';

import { px } from '../../../../utils';

const Period = props => {
  const { start, date } = props;

  return (
    <div>
      <p className="font-[400] text-[#00000096]" style={{ fontSize: px(15), lineHeight: px(20) }}>
        {start ? 'Начало периода' : 'Конец периода'}
      </p>
      <p className="font-[400] text-[#00000096]" style={{ fontSize: px(15), lineHeight: px(20) }}>
        Дата
      </p>

      <div
        className="w-fit border-b border-solid border-[#0000004D] font-[400]"
        style={{ fontSize: px(20), lineHeight: px(26), paddingTop: px(13) }}
      >
        {date.toFormat('dd.LL.yyyy')}
      </div>
    </div>
  );
};

export const SubscriptionPeriod = props => {
  const { period, startDate: defaultStartDate } = props;

  const startDate = defaultStartDate ? DateTime.fromISO(defaultStartDate) : DateTime.now();
  const endDate = period ? DateTime.now().plus({ months: period }) : DateTime.now();

  return (
    <div>
      <p style={{ fontSize: px(32), lineHeight: px(43) }}>Период подписки</p>
      <p className="font-[400]" style={{ fontSize: px(15), lineHeight: px(20) }}>
        Действует бессрочно с момента подписания договора о сотрудничестве и активации кабинета
      </p>
      <p
        className="font-[400]"
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          paddingBottom: px(10),
          paddingTop: px(15),
        }}
      >
        Текущий период
      </p>
      <div className="flex" style={{ gap: px(38) }}>
        <Period start date={startDate} />
        {period ? <Period date={endDate} /> : null}
      </div>
    </div>
  );
};

export default SubscriptionPeriod;
