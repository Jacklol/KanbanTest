/* eslint-disable react/jsx-no-useless-fragment */
import { COLORS } from '@colors';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils/px';
import React from 'react';

import { Icon } from '@/new-architecture/shared/icon';

import { IconsType, LocationTypes } from '../../constants/types';

export const IconInMenu = ({
  multySelectSectors,
  selectedSector,
  iconMode,
  activeFilters,
  locationSelected,
  isPagePauseOrSport,
  opacity,
}) => {
  if (
    (selectedSector && locationSelected?.type === LocationTypes.SERVICE) ||
    locationSelected?.type === LocationTypes.FISHING
  ) {
    return iconMode(COLORS.white, opacity, activeFilters[0]);
  }

  if (activeFilters && locationSelected?.type === LocationTypes.SERVICE) {
    return iconMode(COLORS.white, opacity, activeFilters[0]);
  }

  if (
    activeFilters &&
    (locationSelected?.type === LocationTypes.REST ||
      locationSelected?.type === LocationTypes.SERVICE)
  ) {
    const iconElement = IconsType[activeFilters[0]]?.icon;
    return iconElement
      ? React.cloneElement(iconElement, {
          style: {
            ...iconElement.props.style,
            opacity,
          },
        })
      : null;
  }

  if (
    selectedSector?.place?.includes('free') ||
    multySelectSectors?.some(el => el?.place?.includes('free'))
  ) {
    const iconElement = IconsType.FREEZONEICON.icon;
    return iconElement
      ? React.cloneElement(iconElement, {
          style: { ...iconElement.props.style, opacity },
        })
      : null;
  }

  if (locationSelected?.type === LocationTypes.FISHING) {
    if (
      ((multySelectSectors?.length > 1 || activeFilters?.length > 1) && !selectedSector) ||
      (multySelectSectors?.length > 1 && selectedSector) ||
      (isPagePauseOrSport && multySelectSectors.length === 0)
    ) {
      return (
        <Icon
          style={{
            opacity,
          }}
          type={TypesIcon.SHORE}
          viewBox="0 0 30.31 28.63"
          width={px(30.31)}
          height={px(28.63)}
        />
      );
    }

    if (activeFilters?.length === 1 && !selectedSector) {
      const iconElement = IconsType[activeFilters[0]]?.icon;
      return iconElement
        ? React.cloneElement(iconElement, {
            style: {
              ...iconElement.props.style,
              opacity,
              marginTop: activeFilters[0] === 'BATHICON' ? px(-5) : 0,
            },
          })
        : null;
    }
  }
  return null;
};

export default IconInMenu;
