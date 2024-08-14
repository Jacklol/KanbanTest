/* eslint-disable react/jsx-no-useless-fragment */
import TypesIcon from '@types/TypesIcon';
import { px } from '@utils/px';
import React, { useMemo } from 'react';
import { Icon } from '../../../shared/icon';

import { LocationTypes } from '../../constants/types';
import { useBooking } from '../../hooks';

export const IconInMenu = ({
  pageType,
  multySelectSectors,
  selectedSector,
  iconMode,
  activeFilters,
}) => {
  const {
    setData: setBooking,
    data: {
      locations,
      object,
      filterData,
      selectedSections,
      selectedLocationId,
      objectReservations,
      selectedRatesId,
      user,
      pauseSportPageType,
    },
  } = useBooking();

  const locationSelected = useMemo(
    () => locations?.find(item => item.id === selectedLocationId),
    [selectedLocationId, locations],
  );

  console.log(selectedSector);

  if (locationSelected?.type === LocationTypes.SERVICE) {
    return (
      <Icon
        type={TypesIcon.SPINNINGICONFILLED}
        viewBox="0 0 29.05 30.988"
        width={px(30.31)}
        height={px(28.63)}
        style={{
          color: '#fff',
        }}
      />
    );
  }

  if (locationSelected?.type === LocationTypes.FISHING) {
    if ((multySelectSectors?.length > 1 || activeFilters?.length > 1) && !selectedSector) {
      return (
        <Icon
          type={TypesIcon.SHORE}
          viewBox="0 0 30.31 28.63"
          width={px(30.31)}
          height={px(28.63)}
        />
      );
    } else return iconMode('white');
  }
  return null;
};

export default IconInMenu;
