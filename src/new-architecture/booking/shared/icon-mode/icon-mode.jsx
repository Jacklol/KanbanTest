import { px } from '@utils';
import React, { useCallback } from 'react';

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

export const IconMode = (colorIcon, sector) => {
  return sector?.place?.includes?.('free') ? (
    <FreeZoneIcon
      style={{
        height: px(47),
        width: px(39),
        color: colorIcon,
      }}
    />
  ) : sector?.place?.includes?.('winterFromIce') ? (
    <IceIcon
      style={{
        width: px(35),
        height: px(32),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.('boat') || sector?.services?.includes?.('myBoat') ? (
    <DinghyIcon
      style={{
        width: px(53),
        height: px(43),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.('dinghy') || sector?.services?.includes?.('myDinghy') ? (
    <BoatIcon
      style={{
        width: px(57),
        height: px(25),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.('fishMat') ? (
    <FishMatIcon
      style={{
        width: px(41),
        height: px(27),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.('fishingRod') ? (
    <FishingRodIcon
      style={{
        width: px(33),
        height: px(41),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.('spinning') ? (
    <SpinningIcon
      style={{
        width: px(30),
        height: px(31),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.('landingNet') ? (
    <LandingNetIcon
      style={{
        width: px(47),
        height: px(47),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.('cage') ? (
    <CageIcon
      style={{
        width: px(57),
        height: px(36),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.('float') ? (
    <FloatIcon
      style={{
        width: px(39),
        height: px(37),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.('instructor') ? (
    <InstructorIcon
      style={{
        width: px(54),
        height: px(37),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.includes?.('grill') ? (
    <GrillIcon
      style={{
        width: px(31),
        height: px(32),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.('cottage') ? (
    <CottageIcon
      style={{
        width: px(40),
        height: px(27),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.('bath') ? (
    <BathIcon
      style={{
        height: px(33),
        width: px(36),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.('safari') ? (
    <AwningIcon
      style={{
        width: px(33),
        height: px(28),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.('house') ||
    sector?.watersideObject?.includes?.('ecoHouse') ||
    sector?.watersideObject?.includes?.('trailer') ? (
    <HouseIcon
      style={{
        height: px(31),
        width: px(27),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.('alcove') ? (
    <AlcoveIcon
      style={{
        height: px(27),
        width: px(35),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.('tent') ? (
    <CanopyIcon
      style={{
        height: px(27),
        width: px(35),
        color: colorIcon,
      }}
    />
  ) : sector?.watersideObject?.includes?.('hotel') ? (
    <HotelIcon
      style={{
        height: px(34.262),
        width: px(29.446),
        color: colorIcon,
      }}
    />
  ) : sector?.services?.find?.(i => i?.startsWith?.('lure')) ? (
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
};

export default IconMode;
