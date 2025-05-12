import { px } from '@utils';
import React from 'react';

import {
  AlcoveIcon,
  AwningIcon,
  BathIcon,
  CageIcon,
  CanopyIcon,
  CottageIcon,
  DinghyIcon,
  FishingRodIcon,
  FishMatIcon,
  FloatIcon,
  FreeZoneIcon,
  GrillIcon,
  HotelIcon,
  HouseIcon,
  IceIcon,
  InstructorIcon,
  LandingNetIcon,
  LureIcon,
  ShoreIcon,
  SpinningIcon,
} from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons';
import { BoatIcon } from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/boat';
import { RentBoatIcon } from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/rent-boat';
import { RentDinghyIcon } from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/rent-dinghy';

import { ObjectLocationTypes } from './object-location.type';

export const IconMode = ({ colorIcon, sector, iconWidth, iconHeight }) =>
  sector?.place?.includes?.(ObjectLocationTypes.FREE) ? (
    <FreeZoneIcon
      style={{
        height: px(iconHeight ?? 31),
        width: px(iconWidth ?? 26),
        color: colorIcon,
      }}
      color={colorIcon}
    />
  ) : sector?.place?.includes?.(ObjectLocationTypes.WINTER_FROM_ICE) ? (
    <IceIcon
      style={{
        width: px(iconWidth ?? 35),
        height: px(iconHeight ?? 32),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.BOAT) ? (
    <RentBoatIcon
      style={{
        width: px(iconWidth ?? 53),
        height: px(iconHeight ?? 43),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.MY_BOAT) ? (
    <DinghyIcon
      style={{
        width: px(iconWidth ?? 53),
        height: px(iconHeight ?? 43),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.DINGHY) ? (
    <RentDinghyIcon
      style={{
        width: px(iconWidth ?? 53),
        height: px(iconHeight ?? 43),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.MY_DINGHY) ? (
    <BoatIcon
      style={{
        width: px(iconWidth ?? 57),
        height: px(iconHeight ?? 25),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.FISH_MAT) ? (
    <FishMatIcon
      style={{
        width: px(iconWidth ?? 41),
        height: px(iconHeight ?? 27),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.FISHING_ROD) ? (
    <FishingRodIcon
      style={{
        width: px(iconWidth ?? 33),
        height: px(iconHeight ?? 41),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.SPINNING) ? (
    <SpinningIcon
      style={{
        width: px(iconWidth ?? 30),
        height: px(iconHeight ?? 31),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.LANDING_NET) ? (
    <LandingNetIcon
      style={{
        width: px(iconWidth ?? 47),
        height: px(iconHeight ?? 47),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.CAGE) ? (
    <CageIcon
      style={{
        width: px(iconWidth ?? 57),
        height: px(iconHeight ?? 36),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.FLOAT) ? (
    <FloatIcon
      style={{
        width: px(iconWidth ?? 39),
        height: px(iconHeight ?? 37),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.INSTRUCTOR) ? (
    <InstructorIcon
      style={{
        width: px(iconWidth ?? 54),
        height: px(iconHeight ?? 37),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.GRILL) ? (
    <GrillIcon
      style={{
        width: px(iconWidth ?? 31),
        height: px(iconHeight ?? 32),
        color: colorIcon,
      }}
    />
  ) : sector?.objects?.includes?.(ObjectLocationTypes.COTTAGE) ? (
    <CottageIcon
      style={{
        width: px(iconWidth ?? 40),
        height: px(iconHeight ?? 27),
        color: colorIcon,
      }}
    />
  ) : sector?.objects?.includes?.(ObjectLocationTypes.BATH) ? (
    <BathIcon
      style={{
        height: px(iconHeight ?? 33),
        width: px(iconWidth ?? 36),
        color: colorIcon,
      }}
    />
  ) : sector?.objects?.includes?.(ObjectLocationTypes.SAFARI) ? (
    <AwningIcon
      style={{
        width: px(iconWidth ?? 33),
        height: px(iconHeight ?? 28),
        color: colorIcon,
      }}
    />
  ) : sector?.objects?.includes?.(ObjectLocationTypes.HOUSE) ||
    sector?.objects?.includes?.(ObjectLocationTypes.ECO_HOUSE) ||
    sector?.objects?.includes?.(ObjectLocationTypes.TRAILER) ? (
    <HouseIcon
      style={{
        height: px(iconHeight ?? 31),
        width: px(iconWidth ?? 27),
        color: colorIcon,
      }}
    />
  ) : sector?.objects?.includes?.(ObjectLocationTypes.ALCOVE) ? (
    <AlcoveIcon
      style={{
        height: px(iconHeight ?? 27),
        width: px(iconWidth ?? 35),
        color: colorIcon,
      }}
    />
  ) : sector?.objects?.includes?.(ObjectLocationTypes.TENT) ? (
    <CanopyIcon
      style={{
        height: px(iconHeight ?? 27),
        width: px(iconWidth ?? 35),
        color: colorIcon,
      }}
    />
  ) : sector?.objects?.includes?.(ObjectLocationTypes.HOTEL) ? (
    <HotelIcon
      style={{
        height: px(iconHeight ?? 34.262),
        width: px(iconWidth ?? 29.446),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.find?.(i => i?.startsWith?.(ObjectLocationTypes.LURE)) ? (
    <LureIcon
      style={{
        width: px(iconWidth ?? 27),
        height: px(iconHeight ?? 24),
        color: colorIcon,
      }}
    />
  ) : (
    <ShoreIcon
      style={{
        width: px(iconWidth ?? 31),
        height: px(iconHeight ?? 29),
        color: colorIcon,
      }}
    />
  );
export default IconMode;
