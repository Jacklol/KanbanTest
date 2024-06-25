import React from 'react';

import { TypesIcon } from '../../../types/TypesIcon';
import { Icon } from '../../shared';
import { px } from '../../utils';

export const LocationTypes = {
  FISHING: 'FISHING',
  REST: 'REST',
  SERVICE: 'SERVICE',
};

export const IconsType = {
  SHORE: {
    icon: (
      <Icon type={TypesIcon.SHORE} width={px(30.31)} height={px(28.63)} viewBox="0 0 30.31 28.63" />
    ),
    type: [LocationTypes.FISHING],
    conditions: [],
    conditionsUnInclude: [
      'winterFromIce',
      'free',
      'cottage',
      'bath',
      'safari',
      'house',
      'ecoHouse',
      'trailer',
      'alcove',
      'tent',
      'winter',
    ],
  },

  CANOPY: {
    icon: (
      <Icon
        type={TypesIcon.CANOPY}
        width={px(34.01)}
        height={px(26.71)}
        viewBox="0 0 34.01 26.71"
      />
    ),
    type: [LocationTypes.FISHING],
    conditions: ['cottage', 'bath', 'safari', 'house', 'ecoHouse', 'trailer', 'alcove', 'tent'],
    conditionsUnInclude: [],
  },
  HOUSEOBJECT: {
    icon: (
      <Icon
        type={TypesIcon.HOUSEOBJECT}
        width={px(26.6)}
        height={px(29.89)}
        viewBox="0 0 26.6 29.89"
      />
    ),
    type: [LocationTypes.FISHING],
    conditions: ['house', 'ecoHouse', 'trailer'],
    conditionsUnInclude: ['cottage', 'bath', 'safari'],
  },
  ALCOVE: {
    icon: (
      <Icon
        type={TypesIcon.ALCOVE}
        width={px(34.01)}
        height={px(26.69)}
        viewBox="0 0 34.01 26.69"
      />
    ),
    type: [LocationTypes.FISHING, LocationTypes.REST],
    conditions: ['alcove'],
    conditionsUnInclude: ['cottage', 'bath', 'safari', 'house', 'ecoHouse', 'trailer'],
  },
  FREEZONEICON: {
    icon: <Icon type={TypesIcon.FREEZONEICON} width={px(29)} height={px(28)} viewBox="0 0 29 28" />,
    type: [LocationTypes.FISHING],
    conditions: ['free'],
    conditionsUnInclude: [],
    label: 'free_zone',
  },
  COTTAGEICON: {
    icon: (
      <Icon
        type={TypesIcon.COTTAGEICON}
        width={px(47.54)}
        height={px(26.71)}
        viewBox="0 0 47.54 26.71"
      />
    ),
    type: [LocationTypes.FISHING, LocationTypes.REST],
    conditions: ['cottage'],
    conditionsUnInclude: ['free'],
  },
  AWNINGICON: {
    icon: (
      <Icon type={TypesIcon.AWNINGICON} width={px(31)} height={px(25.68)} viewBox="0 0 31 25.68" />
    ),
    type: [LocationTypes.FISHING, LocationTypes.REST],
    conditions: ['safari', 'tent'],
    conditionsUnInclude: ['cottage', 'bath'],
  },
  BATHICON: {
    icon: (
      <Icon
        type={TypesIcon.BATHICON}
        width={px(35.94)}
        height={px(32.92)}
        viewBox="0 0 35.94 32.92"
      />
    ),
    type: [LocationTypes.FISHING, LocationTypes.REST],
    conditions: ['bath', 'cottage'],
    conditionsUnInclude: [],
  },
  HOTELICON: {
    icon: (
      <Icon
        type={TypesIcon.HOTELICON}
        width={px(34.26)}
        height={px(29.45)}
        viewBox="0 0 34.26 29.45"
      />
    ),
    type: [LocationTypes.REST],
    conditions: ['hotel'],
    conditionsUnInclude: [],
  },
  BOATICON: {
    icon: (
      <Icon
        type={TypesIcon.BOATICON}
        width={px(37.23)}
        height={px(30.19)}
        viewBox="0 0 37.23 30.19"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['boat', 'myBoat'],
    conditionsUnInclude: [],
  },
  SHIPICON: {
    icon: (
      <Icon
        type={TypesIcon.SHIPICON}
        width={px(37.23)}
        height={px(30.19)}
        viewBox="0 0 37.23 30.19"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['dinghy', 'myDinghy'],
    conditionsUnInclude: [],
  },
  FISHMATICON: {
    icon: (
      <Icon
        type={TypesIcon.FISHMATICON}
        width={px(27.95)}
        height={px(18.49)}
        viewBox="0 0 27.95 18.49"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['fishMat'],
    conditionsUnInclude: [],
  },
  FISHINGRODICON: {
    icon: (
      <Icon
        type={TypesIcon.FISHINGRODICON}
        width={px(33.72)}
        height={px(23.67)}
        viewBox="0 0 33.72 23.67"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['fishingRod'],
    conditionsUnInclude: [],
  },
  SPINNINGICON: {
    icon: (
      <Icon
        type={TypesIcon.SPINNINGICON}
        width={px(29.05)}
        height={px(30.99)}
        viewBox="0 0 29.05 30.99"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['spinning'],
    conditionsUnInclude: [],
  },
  LANDINGNETICON: {
    icon: (
      <Icon
        type={TypesIcon.LANDINGNETICON}
        width={px(31.95)}
        height={px(24.73)}
        viewBox="5.7 2.8 31.95 24.73"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['landingNet'],
    conditionsUnInclude: [],
  },
  CAGEICON: {
    icon: (
      <Icon
        type={TypesIcon.CAGEICON}
        width={px(35.54)}
        height={px(22.4)}
        viewBox="0 0 35.54 22.4"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['cage'],
    conditionsUnInclude: [],
  },
  FLOATICON: {
    icon: (
      <Icon
        type={TypesIcon.FLOATICON}
        width={px(32.3)}
        height={px(30.98)}
        viewBox="0 0 32.3 30.98"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['float'],
    conditionsUnInclude: [],
  },
  INSTRUCTORICON: {
    icon: (
      <Icon
        type={TypesIcon.INSTRUCTORICON}
        width={px(34.07)}
        height={px(23.53)}
        viewBox="0 0 34.07 23.53"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['instructor'],
    conditionsUnInclude: [],
  },
  GRILLICON: {
    icon: (
      <Icon
        type={TypesIcon.GRILLICON}
        width={px(30.31)}
        height={px(31.8)}
        viewBox="0 0 30.31 31.8"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['grill'],
    conditionsUnInclude: [],
  },
  LUREICON: {
    icon: <Icon type={TypesIcon.LUREICON} width={px(27)} height={px(24)} viewBox="0 0 27 24" />,
    type: [LocationTypes.SERVICE],
    conditions: ['lure1', 'lure2', 'lure3', 'lure4', 'lure5', 'lure6', 'lure7'],
    conditionsUnInclude: [],
  },
  ICEICON: {
    icon: (
      <Icon
        type={TypesIcon.ICEICON}
        width={px(29.25)}
        height={px(31.02)}
        viewBox="0 0 29.25 31.02"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['winterFromIce', 'winter'],
    conditionsUnInclude: [],
    label: 'winter_from_ice',
  },
};

export const TarifPriceType = {
  DAY: 'ДЕНЬ',
  TWHOUR: 'СУТКИ',
  NIGHT: 'НОЧЬ',
};

export default { LocationTypes, IconsType, TarifPriceType };
