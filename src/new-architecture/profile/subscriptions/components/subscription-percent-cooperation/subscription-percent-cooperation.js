import React, { useMemo } from 'react';

import { CheckboxFieldGroup } from '../../../../shared/checkbox-field-group';
import { px } from '../../../../utils';
import { SubscriptionCooperationTitle } from '../subscription-cooperation-title';
import { SubscriptionPeriod } from '../subscription-period';

const RadioLabel = props => {
  const { title, description, warningText, isNewLineWarning = true, link, onClick } = props;
  return (
    <div>
      <p>{title}</p>
      {description ? (
        <p style={{ fontSize: px(15), lineHeight: px(20) }}>
          {description} {isNewLineWarning ? <br /> : null}
          <span className="!text-[#FF0A0A]">{warningText}</span>
        </p>
      ) : null}
      {link ? (
        <a
          className="text-black underline"
          style={{ fontSize: px(15), lineHeight: px(20) }}
          href="test"
          onClick={onClick}
        >
          Условия и Правила
        </a>
      ) : null}
    </div>
  );
};

const CooperationItem = props => {
  const { onChange, onClick, radioItems, title, description, containerStyles, value } = props;

  const items = useMemo(
    () =>
      // eslint-disable-next-line no-shadow
      radioItems.map(({ value, ...radioProps }, index) => ({
        id: index,
        label: <RadioLabel {...radioProps} />,
        value,
        onClick,
        styles: { border: 'none' },
      })),
    [radioItems],
  );
  return (
    <div>
      <SubscriptionCooperationTitle title={title} description={description} />
      <CheckboxFieldGroup
        scrollDisable
        containerStyles={containerStyles}
        withIcon={false}
        radio
        value={value}
        contentStyles={{ paddingLeft: '0px', paddingRight: '20px' }}
        items={items}
        onChange={onChange}
      />
    </div>
  );
};

export const SubscriptionPercentCooperation = props => {
  const { data, subscription } = props;

  return (
    <div>
      {data.map(item => (
        <CooperationItem key={item.title} {...item} />
      ))}
      <SubscriptionPeriod startDate={subscription?.owned?.startDate} />
    </div>
  );
};

export default SubscriptionPercentCooperation;
