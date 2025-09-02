import { COLORS } from '@colors';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils/px';
import React from 'react';

import { Icon } from '@/new-architecture/shared/icon';

import { IconsType, LocationTypes } from '../../constants/types';

export const IconInMenu = ({
  multiSelectSectors,
  selectedSector,
  iconMode,
  activeFilters,
  locationSelected,
  isPagePauseOrSport,
  opacity,
}) => {
  const filters = isPagePauseOrSport ? [] : activeFilters;

  if (
    ((selectedSector && locationSelected?.type === LocationTypes.SERVICE) ||
      locationSelected?.type === LocationTypes.FISHING ||
      locationSelected?.type === LocationTypes.REST) &&
    filters
  ) {
    return iconMode(COLORS.white, opacity, filters[0]);
  }

  if (filters && locationSelected?.type === LocationTypes.SERVICE) {
    return iconMode(COLORS.white, opacity, filters[0]);
  }

  if (
    selectedSector?.place?.includes('free') ||
    multiSelectSectors?.some(el => el?.place?.includes('free'))
  ) {
    const iconElement = IconsType.FREE_ZONE_ICON.icon;
    return iconElement
      ? React.cloneElement(iconElement, { style: { ...iconElement.props.style, opacity } })
      : null;
  }

  if (locationSelected?.type === LocationTypes.FISHING) {
    if (
      ((multiSelectSectors?.length > 1 || filters?.length > 1) && !selectedSector) ||
      (multiSelectSectors?.length > 1 && selectedSector) ||
      (isPagePauseOrSport && multiSelectSectors.length === 0)
    ) {
      return (
        <Icon
          style={{ opacity }}
          type={TypesIcon.SHORE}
          viewBox="0 0 30.31 28.63"
          width={px(30.31)}
          height={px(28.63)}
        />
      );
    }

    if (filters?.length === 1 && !selectedSector) {
      const iconElement = IconsType[filters[0]]?.icon;
      return iconElement
        ? React.cloneElement(iconElement, {
            style: {
              ...iconElement.props.style,
              opacity,
              marginTop: filters[0] === 'BATH_ICON' ? px(-5) : 0,
            },
          })
        : null;
    }
  }
  return null;
};

export default IconInMenu;
