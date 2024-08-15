/* eslint-disable react/jsx-no-useless-fragment */
import TypesIcon from '@types/TypesIcon';
import { px } from '@utils/px';
import React, { useMemo } from 'react';

import { Icon } from '../../../shared/icon';
import { IconsType, LocationTypes } from '../../constants/types';
import { useBooking } from '../../hooks';

export const IconInMenu = ({ multySelectSectors, selectedSector, iconMode, activeFilters }) => {
  const {
    data: { locations, selectedLocationId },
  } = useBooking();

  const locationSelected = useMemo(
    () => locations?.find(item => item.id === selectedLocationId),
    [selectedLocationId, locations],
  );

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

  if (locationSelected?.type === LocationTypes.REST) {
    return IconsType?.[activeFilters?.[0]]?.icon;
  }

  if (locationSelected?.type === LocationTypes.FISHING) {
    if (
      ((multySelectSectors?.length > 1 || activeFilters?.length > 1) && !selectedSector) ||
      (multySelectSectors?.length > 1 && selectedSector)
    ) {
      return (
        <Icon
          type={TypesIcon.SHORE}
          viewBox="0 0 30.31 28.63"
          width={px(30.31)}
          height={px(28.63)}
        />
      );
    }

    if (selectedSector) return iconMode('white');

    if (activeFilters?.length === 1 && !selectedSector)
      return IconsType?.[activeFilters?.[0]]?.icon;
  }
  return null;
};

export default IconInMenu;
