import bgBlue from '@assets/images/bg-blue.jpg';
import React, { useEffect, useMemo } from 'react';

import { TypesIcon } from '../../../types/TypesIcon';
import { ObjectOffersIcons } from '../../object/components/object-offers-modal/components';
import { Dropdown, Icon } from '../../shared';
import { px } from '../../utils';
import { useBooking } from '../hooks';
import { Header } from '../shared/header';

export const Filter = () => {
  const {
    setData: setBooking,
    data: { locations, object, dropdownSelected },
  } = useBooking();

  const allSections = useMemo(() => locations.flatMap(({ sections }) => sections));

  return (
    <main>
      <Header showHeaderTitle showLeftBackButton />
      <div
        style={{
          backgroundImage: `url(${bgBlue})`,
          backgroundRepeat: 'no-repeat',
          minHeight: px(568),
          backgroundSize: '100%',
          paddingLeft: px(15),
          paddingRight: px(15),
        }}
      >
        <div
          className="flex justify-center"
          style={{
            paddingTop: px(29),
          }}
        >
          <div className="flex justify-center">
            <div style={{ width: px(30) }}>
              <Icon
                style={{
                  opacity: '50%',
                }}
                type={TypesIcon.SETTINGSBOOKING}
                width={px(20)}
                height={px(19)}
                viewBox="0 0 20 19"
              />
            </div>
            <h4 style={{ fontSize: px(32), color: 'white', opacity: '50%' }}>Фильтр</h4>
          </div>
        </div>
        <div
          style={{
            marginBottom: px(20),
          }}
        >
          <Dropdown
            light
            items={locations?.map(({ name: label, id: value }) => ({
              label,
              value,
            }))}
            value={dropdownSelected ?? {}}
            onChange={value => {
              setBooking({ dropdownSelected: value });
            }}
          />
        </div>
        <div
          style={{
            borderWidth: 1,
            borderColor: 'red',
          }}
        >
          Icons
        </div>
        <div
          style={{
            borderWidth: 1,
            borderColor: 'red',
          }}
        >
          Tarifs
        </div>
      </div>
    </main>
  );
};
export default Filter;
