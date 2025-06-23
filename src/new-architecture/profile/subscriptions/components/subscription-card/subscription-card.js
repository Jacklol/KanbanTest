/* eslint-disable camelcase */
import React, { useMemo } from 'react';

import { Button } from '../../../../../components';
import { px } from '../../../../utils';

export const SubscriptionCard = props => {
  const { onClick, owned, image, fields, rates, type } = props;

  const color = owned ? '#39CA24' : '#0A84FE';
  const statusTitle = owned ? 'Активная' : 'Подключить';

  const status = useMemo(() => {
    if (type === 'OBJECT_SUB') {
      return fields?.status;
    }

    if (!fields || !rates) {
      return 0;
    }

    if (owned) {
      const multiplied =
        fields.status *
        (owned.cooperationType === 'ONE'
          ? 1
          : owned.cooperationType === 'THREE'
            ? 3
            : owned.cooperationType === 'SIX'
              ? 6
              : owned.cooperationType === 'TWELVE'
                ? 12
                : 0);

      return (
        multiplied -
        (rates[
          owned.cooperationType === 'ONE'
            ? 0
            : owned.cooperationType === 'THREE'
              ? 1
              : owned.cooperationType === 'SIX'
                ? 2
                : owned.cooperationType === 'TWELVE'
                  ? 3
                  : 0
        ].persantage /
          100) *
          multiplied
      );
    }

    const multiplied =
      fields.status *
      (fields.cooperation === '1 месяц'
        ? 1
        : fields.cooperation === '3 месяца'
          ? 3
          : fields.cooperation === '6 месяцев'
            ? 6
            : fields.cooperation === '12 месяцев'
              ? 12
              : 0);

    return (
      multiplied -
      (rates[
        fields.cooperation === '1 месяц'
          ? 0
          : fields.cooperation === '3 месяца'
            ? 1
            : fields.cooperation === '6 месяцев'
              ? 2
              : fields.cooperation === '12 месяцев'
                ? 3
                : 0
      ].persantage /
        100) *
        multiplied
    );
  }, [fields, rates]);

  return (
    <div
      style={{
        borderRadius: px(15),
        paddingBottom: px(15),
        overflow: 'hidden',
      }}
      className="justify-center rounded-lg border border-black"
    >
      <img className="w-full" src={image} alt="Sunset in the mountains" />
      <div
        style={{
          padding: px(15),
          marginTop: px(10),
        }}
        className="flex items-center justify-between"
      >
        <div style={{ fontSize: px(15), fontWeight: 400 }}>Статус подписки</div>
        <div
          style={{
            fontSize: px(20),
            fontWeight: 400,
          }}
          className="text-[#F70303]"
        >
          {status === 0 ? 1 : status}
        </div>
      </div>
      <Button
        onClick={onClick}
        height={38}
        borderRadius={20}
        marginTop={12}
        bgColor={color}
        color="#ffffff"
        style={{ marginLeft: px(15) }}
      >
        {statusTitle}
      </Button>
    </div>
  );
};

export default SubscriptionCard;
