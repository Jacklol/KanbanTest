import React, { useMemo, useState } from 'react';

import { CardInformation } from '../../../shared';
import { CheckboxFieldGroup } from '../../../shared/checkbox-field-group';
import {
  dropdownsSubscriptionsInfoKeys,
  staticSubscriptionsInfoKeys,
  subscriptionsInfoTitle,
} from '../../constants/subscriptions';

export const SubscriptionCardInfo = props => {
  const { activeIndex } = props;

  const [openDropdownIds, setOpenDropdownIds] = useState([]);

  const handleComponentClick = id => {
    if (openDropdownIds.includes(id)) {
      setOpenDropdownIds(openDropdownIds.filter(item => item !== id));
    } else {
      setOpenDropdownIds([...openDropdownIds, id]);
    }
  };

  const staticData = useMemo(
    () =>
      staticSubscriptionsInfoKeys.map((item, index) => ({
        id: index,
        title: { label: subscriptionsInfoTitle[item] },
        value: props[item],
      })),
    [props],
  );

  const dropdownsData = useMemo(
    () =>
      dropdownsSubscriptionsInfoKeys.map((item, index) => ({
        id: index,
        title: { label: subscriptionsInfoTitle[item] },
        text: <CheckboxFieldGroup />,
      })),
    [],
  );

  return (
    <div
      className=" footer__dropdowns "
      style={{
        background: 'white',
      }}
    >
      <CardInformation data={staticData} />
      <CardInformation
        key={`cardInfoDropDowns-${activeIndex}`}
        handleComponentClick={handleComponentClick}
        data={dropdownsData}
        dropDown
      />
    </div>
  );
};
export default SubscriptionCardInfo;
