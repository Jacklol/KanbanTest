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
import { ObjectLocationTypes } from './object-location.type';

export const IconMode = ({ colorIcon, sector }) =>
  sector?.place?.includes?.(ObjectLocationTypes.FREE) ? (
    <FreeZoneIcon
      style={{
        height: px(31),
        width: px(26),
        color: colorIcon,
      }}
    />
  ) : sector?.place?.includes?.(ObjectLocationTypes.WINTER_FROM_ICE) ? (
    <IceIcon
      style={{
        width: px(35),
        height: px(32),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.BOAT) ||
    sector?.services?.includes?.(ObjectLocationTypes.MY_BOAT) ? (
    <DinghyIcon
      style={{
        width: px(53),
        height: px(43),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.DINGHY) ||
    sector?.services?.includes?.(ObjectLocationTypes.MY_DINGHY) ? (
    <BoatIcon
      style={{
        width: px(57),
        height: px(25),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.FISH_MAT) ? (
    <FishMatIcon
      style={{
        width: px(41),
        height: px(27),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.FISHING_ROD) ? (
    <FishingRodIcon
      style={{
        width: px(33),
        height: px(41),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.SPINNING) ? (
    <SpinningIcon
      style={{
        width: px(30),
        height: px(31),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.LANDING_NET) ? (
    <LandingNetIcon
      style={{
        width: px(47),
        height: px(47),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.CAGE) ? (
    <CageIcon
      style={{
        width: px(57),
        height: px(36),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.FLOAT) ? (
    <FloatIcon
      style={{
        width: px(39),
        height: px(37),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.INSTRUCTOR) ? (
    <InstructorIcon
      style={{
        width: px(54),
        height: px(37),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.(ObjectLocationTypes.GRILL) ? (
    <GrillIcon
      style={{
        width: px(31),
        height: px(32),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.(ObjectLocationTypes.COTTAGE) ? (
    <CottageIcon
      style={{
        width: px(40),
        height: px(27),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.(ObjectLocationTypes.BATH) ? (
    <BathIcon
      style={{
        height: px(33),
        width: px(36),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.(ObjectLocationTypes.SAFARI) ? (
    <AwningIcon
      style={{
        width: px(33),
        height: px(28),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.(ObjectLocationTypes.HOUSE) ||
    sector?.watersideObject?.includes?.(ObjectLocationTypes.ECO_HOUSE) ||
    sector?.watersideObject?.includes?.(ObjectLocationTypes.TRAILER) ? (
    <HouseIcon
      style={{
        height: px(31),
        width: px(27),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.(ObjectLocationTypes.ALCOVE) ? (
    <AlcoveIcon
      style={{
        height: px(27),
        width: px(35),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.(ObjectLocationTypes.TENT) ? (
    <CanopyIcon
      style={{
        height: px(27),
        width: px(35),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.(ObjectLocationTypes.HOTEL) ? (
    <HotelIcon
      style={{
        height: px(34.262),
        width: px(29.446),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.find?.(i => i?.startsWith?.(ObjectLocationTypes.LURE)) ? (
    <LureIcon
      style={{
        width: px(27),
        height: px(24),
        color: colorIcon,
      }}
    />
  ) : (
    <ShoreIcon
      style={{
        width: px(31),
        height: px(29),
        color: colorIcon,
      }}
    />
  );
export default IconMode;
