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
  if (locationSelected?.type === LocationTypes.SERVICE) {
    return (
      <Icon
        type={TypesIcon.SPINNINGICONFILLED}
        viewBox="0 0 29.05 30.988"
        width={px(30.31)}
        height={px(28.63)}
        style={{
          color: COLORS.white,
          opacity,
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

    // WORKAROUND to show free zone icon with correct size in menu
    // It is needed because iconMode is the same function for header & icon in menu

    if (
      selectedSector?.place?.includes('free') ||
      multySelectSectors?.some(el => el?.place?.includes('free'))
    ) {
      const iconElement = IconsType.FREEZONEICON.icon;
      return iconElement
        ? React.cloneElement(iconElement, { style: { ...iconElement.props.style, opacity } })
        : null;
    }

    if (selectedSector) {
      // если iconMode — функция возвращающая JSX.Element, передаем цвет и стиль так:
      return iconMode(COLORS.white, { style: { opacity } });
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
