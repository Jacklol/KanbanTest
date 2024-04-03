import React, { useMemo } from 'react';

import { CheckboxFieldGroup } from '../../../shared/checkbox-field-group';
import { px } from '../../../utils';
import { SubscriptionCooperationTitle } from '../subscription-cooperation-title';
import { SubscriptionPeriod } from '../subscription-period';

const RadioLabel = props => {
  const { title, description, warningText, isNewLineWarning = true, link } = props;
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
        >
          Условия и Правила
        </a>
      ) : null}
    </div>
  );
};

const CooperationItem = props => {
  const { onChange, radioItems, title, description, containerStyles } = props;

  const items = useMemo(
    () =>
      radioItems.map(({ value, ...radioProps }) => ({
        label: <RadioLabel {...radioProps} />,
        value,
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
        contentStyles={{ paddingLeft: '0px', paddingRight: '20px' }}
        items={items}
        onChange={onChange}
      />
    </div>
  );
};

export const SubscriptionPercentCooperation = props => {
  const { data } = props;

  return (
    <div>
      {data.map(item => (
        <CooperationItem key={item.title} {...item} />
      ))}
      <SubscriptionPeriod />
    </div>
  );
};

export default SubscriptionPercentCooperation;
