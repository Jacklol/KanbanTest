import { COLORS } from '@colors';
import { TariffCard } from '@components/tariff-card';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';

import RentalBoatIcon from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/rental-boat';
import RentalShipIcon from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/rental-ship';
import ShoreWithPlusIcon from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/shore-with-plus';

import {
  AlcoveIcon,
  AWNING_ICON,
  BATH_ICON,
  CanopyIcon,
  COTTAGE_ICON,
  FREE_ZONE_ICON,
  HOTEL_ICON,
  HouseIcon,
  ICE_ICON,
} from '../../profile/offers/components/fishing-menu/components/sector/icons';
import { Icon } from '../../shared';
import { LANDING_NET_ICON } from '../components/sector/icons';

export const ReservationStatus = {
  PENDING: 'PENDING', // Unpaid reservations are not displayed
  CONFIRMED: 'CONFIRMED', // Paid, current and upcoming should be displayed
  START: 'START', // The current ones have begun
  CANCELLED: 'CANCELLED',
  REJECTED: 'REJECTED',
  COMPLETE: 'COMPLETE', // Closed past
};

export const ReservationStatusForMenuTranslate = {
  UPCOMING: 'Предстоящие',
  PAST: 'Прошлые',
  CURRENT: 'Текущие',
  CANCELLED: 'Отмененные',
  REJECTED: 'Отмененные',
};

export const ReservationStatusForMenu = {
  UPCOMING: 'UPCOMING',
  PAST: 'PAST',
  CURRENT: 'CURRENT',
  CANCELLED: ReservationStatus.CANCELLED,
  REJECTED: ReservationStatus.REJECTED,
};

export const ReservationsTypes = {
  SPORT: 'COMPETITION',
  PAUSE: 'PAUSE',
  DEFAULT: 'DEFAULT',
};

export const ReservationsSubTypes = {
  BLOCK: 'block',
  START: 'start',
  END: 'end',
  HOUR: 'hour',
};

export const LocationTypes = {
  FISHING: 'FISHING',
  REST: 'REST',
  SERVICE: 'SERVICE',
  PAUSE: 'PAUSE',
  SPORT: 'SPORT',
};

export const CategoryTypes = {
  FISHING: 'РЫБАЛКА',
  REST: 'ОТДЫХ',
  SERVICE: 'УСЛУГИ',
  PAUSE: 'ПАУЗА',
  SPORT: 'СПОРТ',
};

export const PeriodType = {
  DAY: 'DAY',
  TWHOUR: 'TWHOUR',
  NIGHT: 'NIGHT',
  HOUR: 'HOUR',
};

export const CartTypeRu = {
  DISCOUNT: 'Скидочная',
  CLUB: 'Клубная',
  PREFERENTIAL: 'Льготная',
};

export const MonthTypes = {
  '01': 'Январь',
  '02': 'Февраль',
  '03': 'Март',
  '04': 'Апрель',
  '05': 'Май',
  '06': 'Июнь',
  '07': 'Июль',
  '08': 'Август',
  '09': 'Сентябрь',
  10: 'Октябрь',
  11: 'Ноябрь',
  12: 'Декабрь',
};

export const MonthAbbrTypes = {
  Jan: '01',
  Feb: '02',
  Mar: '03',
  Apr: '04',
  May: '05',
  Jun: '06',
  Jul: '07',
  Aug: '08',
  Sep: '09',
  Oct: '10',
  Nov: '11',
  Dec: '12',
};
export const FishingOffer = {
  name: 'РЫБАЛКА',
  type: 'FISHING',
  icon: (
    <Icon
      type={TypesIcon.BIG_FISH}
      viewBox="0 0 50.226 22.966"
      width={px(50.226)}
      height={px(22.966)}
    />
  ),
  offers: ['МОСТИК', 'НАВЕС', 'ДОМИК', 'FREE ZONE', '...'],
};
export const ArrayOfOffersClient = [
  FishingOffer,
  {
    name: 'ОТДЫХ',
    type: 'REST',
    icon: (
      <Icon type={TypesIcon.RELAX} viewBox="0 0 17.99 42.92" width={px(17.99)} height={px(42.92)} />
    ),
    offers: ['ОТЕЛЬ', 'КОТТЕДЖ', 'БЕСЕДКА', 'БАНЯ, САУНА', '...'],
  },
  {
    name: 'УСЛУГИ',
    type: 'SERVICE',
    icon: (
      <Icon type={TypesIcon.BOAT} viewBox="0 0 52.43 42.52" width={px(52.43)} height={px(42.52)} />
    ),
    offers: ['ЛОДКА', 'СНАСТИ', 'ПРИКОРМКА', 'ОБОРУДОВАНИЕ', '...'],
  },
];

export const ArrayOfOffersOwnerFishing = [
  FishingOffer,
  {
    name: 'ПАУЗА',
    type: 'PAUSE',
    icon: (
      <Icon
        type={TypesIcon.REPAIR}
        viewBox="0 0 36.96 35.78"
        width={px(36.96)}
        height={px(35.78)}
        currentColor={COLORS.white}
        opacity="0.5"
      />
    ),
    offers: ['РЕМОНТ', 'АВАРИЯ', 'УЧЕТ', 'ПЕРЕРЫВ', '...'],
  },
  {
    name: 'СПОРТ',
    type: 'SPORT',
    icon: (
      <Icon
        type={TypesIcon.COMPETITION}
        viewBox="0 0 31 35.78"
        width={px(31)}
        height={px(35.78)}
        currentColor={COLORS.white}
        opacity="0.5"
      />
    ),
    offers: ['ТУРНИР', 'ЧЕМПИОНАТ', 'СОРЕВНОВАНИЕ', 'ВСТРЕЧА', '...'],
  },
];

export const ArrayOfOffersOwnerRest = [
  FishingOffer,
  {
    name: 'ОТДЫХ',
    type: 'REST',
    icon: (
      <Icon type={TypesIcon.RELAX} viewBox="0 0 17.99 42.92" width={px(17.99)} height={px(42.92)} />
    ),
    offers: ['ОТЕЛЬ', 'КОТТЕДЖ', 'БЕСЕДКА', 'БАНЯ, САУНА', '...'],
  },
  {
    name: 'ПАУЗА',
    type: 'PAUSE',
    icon: (
      <Icon
        type={TypesIcon.REPAIR}
        viewBox="0 0 36.96 35.78"
        width={px(36.96)}
        height={px(35.78)}
        currentColor={COLORS.white}
        opacity="0.5"
      />
    ),
    offers: ['РЕМОНТ', 'АВАРИЯ', 'УЧЕТ', 'ПЕРЕРЫВ', '...'],
  },
];
export const IMPORTANT_RULES_ARRAY = [
  {
    label:
      'При отсутствии необходимого оборудования или несоблюдения правил водоема, вам могут запретить въезд или ловлю. Деньги в этом случае не возвращаются',
  },
  {
    label:
      'Пойманную рыбу, НЕ ВЫНОСЯ ЗА ПРЕДЕЛЫ СЕКТОРА, можно сфотографировать, а затем необходимо обязательно отпустить',
  },
  { label: 'Использовать только профессиональные снасти и монтажи, не травмирующие рыбу' },
  { label: 'Использовать карповый мат' },
  { label: 'Использовать карповый подсак с мелкими ячейками' },
  { label: 'Использовать специальную сумку для взвешивания и/или хранения рыб и для фотосессий' },
  { label: 'Использовать септик для обработки ран у рыбы' },
];

const lurePlace = 'прикормка';

export const PlaceTypes = {
  bridge: 'мостик',
  pontoon: 'пантон',
  english: 'английский берег',
  wild: 'дикий берег',
  free: 'FREE ZONE',
  winterFromIce: 'зимняя со льда',
  bath: 'баня',
  cottage: 'коттедж',
  safari: 'сафари - тент',
  trailer: 'вагончик',
  house: 'домик',
  ecoHouse: 'эко-домик',
  alcove: 'беседка',
  tent: 'навес',
  hotel: 'отель',
  boat: 'прокат лодки',
  myBoat: 'со своей лодкой',
  dinghy: 'аренда кораблика',
  myDinghy: 'со своим корабликом',
  fishMat: 'аренда мата для рыбы',
  fishingRod: 'аренда удилища',
  spinning: 'аренда спининга',
  landingNet: 'аренда подсака',
  cage: 'садок',
  float: 'аренда маркер. поплавка',
  instructor: 'инструктор',
  grill: 'аренда мангала',
  lure1: lurePlace,
  lure2: lurePlace,
  lure3: lurePlace,
  lure4: lurePlace,
  lure5: lurePlace,
  lure6: lurePlace,
  lure7: lurePlace,
};

export const TariffsTypes = {
  HOUR: 'ЧАС',
  DAY: 'ДЕНЬ',
  NIGHT: 'НОЧЬ',
  TWHOUR: 'СУТКИ',
};

export const IconsType = {
  SHORE: {
    icon: (
      <Icon
        type={TypesIcon.SHORE}
        style={{
          opacity: 0.5,
        }}
        width={px(30.31)}
        height={px(28.63)}
        viewBox="0 0 30.31 28.63"
      />
    ),
    type: [LocationTypes.FISHING],
    conditions: ['bridge', 'pontoon', 'english', 'wild'],
    conditionsUnInclude: [],
  },
  CANOPY: {
    icon: (
      <Icon
        type={TypesIcon.CANOPY}
        width={px(34.01)}
        style={{
          opacity: 0.5,
        }}
        height={px(26.71)}
        viewBox="0 0 34.01 26.71"
      />
    ),
    type: [LocationTypes.FISHING],
    conditions: ['tent'],
    conditionsUnInclude: [],
  },
  HOUSE_OBJECT: {
    icon: (
      <Icon
        type={TypesIcon.HOUSE_OBJECT}
        width={px(26.6)}
        height={px(29.89)}
        style={{
          opacity: 0.5,
        }}
        viewBox="0 0 26.6 30.3"
      />
    ),
    type: [LocationTypes.FISHING, LocationTypes.REST],
    conditions: ['house', 'ecoHouse', 'trailer'],
    conditionsUnInclude: [],
  },
  ALCOVE: {
    icon: (
      <Icon
        type={TypesIcon.ALCOVE}
        style={{
          opacity: 0.5,
        }}
        width={px(34.01)}
        height={px(26.69)}
        viewBox="0 0 34.01 26.69"
      />
    ),
    type: [LocationTypes.FISHING, LocationTypes.REST],
    conditions: ['alcove'],
    conditionsUnInclude: [],
  },
  FREE_ZONE_ICON: {
    icon: (
      <Icon
        type={TypesIcon.FREE_ZONE_ICON}
        style={{
          opacity: 0.5,
        }}
        width={px(24)}
        height={px(27)}
        viewBox="0 0 24.834 27.109"
      />
    ),
    type: [LocationTypes.FISHING],
    conditions: ['free'],
    conditionsUnInclude: [],
    label: 'free_zone',
  },
  COTTAGE_ICON: {
    icon: (
      <Icon
        type={TypesIcon.COTTAGE_ICON}
        style={{
          opacity: 0.5,
        }}
        width={px(35)}
        height={px(26.71)}
        viewBox="0 0 47.54 26.71"
      />
    ),
    type: [LocationTypes.FISHING, LocationTypes.REST],
    conditions: ['cottage'],
    conditionsUnInclude: [],
  },
  AWNING_ICON: {
    icon: (
      <Icon
        style={{
          opacity: 0.5,
        }}
        type={TypesIcon.AWNING_ICON}
        width={px(31)}
        height={px(26)}
        viewBox="0 0 31 27"
      />
    ),
    type: [LocationTypes.FISHING, LocationTypes.REST],
    conditions: ['safari'],
    conditionsUnInclude: [],
  },
  BATH_ICON: {
    icon: (
      <Icon
        type={TypesIcon.BATH_ICON}
        style={{
          opacity: 0.5,
        }}
        width={px(32)}
        height={px(29)}
        viewBox="0 0 35.94 32.92"
      />
    ),
    type: [LocationTypes.FISHING, LocationTypes.REST],
    conditions: ['bath'],
    conditionsUnInclude: [],
  },
  HOTEL_ICON: {
    icon: (
      <Icon
        style={{
          opacity: 0.5,
        }}
        type={TypesIcon.HOTEL_ICON}
        width={px(34.26)}
        height={px(29.45)}
        viewBox="0 0 34.26 29.45"
      />
    ),
    type: [LocationTypes.REST],
    conditions: ['hotel'],
    conditionsUnInclude: [],
  },
  BOAT_ICON: {
    icon: (
      <Icon
        style={{
          opacity: 0.5,
        }}
        type={TypesIcon.BOAT_ICON}
        width={px(37.23)}
        height={px(30.19)}
        viewBox="0 0 37.23 30.19"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['myBoat'],
    conditionsUnInclude: [],
  },
  RENT_BOAT_ICON: {
    icon: (
      <Icon
        style={{
          opacity: 0.5,
        }}
        type={TypesIcon.RENT_BOAT_ICON}
        width={px(37.23)}
        height={px(30.19)}
        viewBox="0 0 37.23 30.19"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['boat'],
    conditionsUnInclude: [],
  },
  SHIP_ICON: {
    icon: (
      <Icon
        style={{
          opacity: 0.5,
        }}
        type={TypesIcon.SHIP_ICON}
        width={px(34)}
        height={px(30.19)}
        viewBox="0 0 34 18"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['myDinghy'],
    conditionsUnInclude: [],
  },
  RENT_SHIP_ICON: {
    icon: (
      <Icon
        style={{
          opacity: 0.5,
        }}
        type={TypesIcon.RENT_SHIP_ICON}
        width={px(34)}
        height={px(30.19)}
        viewBox="0 0 34 18"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['dinghy'],
    conditionsUnInclude: [],
  },
  FISH_MAT_ICON: {
    icon: (
      <Icon
        style={{
          opacity: 0.5,
        }}
        type={TypesIcon.FISH_MAT_ICON}
        width={px(27.95)}
        height={px(18.49)}
        viewBox="0 0 27.95 18.49"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['fishMat'],
    conditionsUnInclude: [],
  },
  FISHING_ROD_ICON: {
    icon: (
      <Icon
        style={{
          opacity: 0.5,
        }}
        type={TypesIcon.FISHING_ROD_ICON}
        width={px(33.72)}
        height={px(23.67)}
        viewBox="0 0 33.72 23.67"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['fishingRod'],
    conditionsUnInclude: [],
  },
  SPINNING_ICON: {
    icon: (
      <Icon
        type={TypesIcon.SPINNING_ICON}
        width={px(29.05)}
        style={{
          opacity: 0.5,
        }}
        height={px(30.99)}
        viewBox="0 0 29.05 30.99"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['spinning'],
    conditionsUnInclude: [],
  },
  LANDING_NET_ICON: {
    icon: (
      <Icon
        type={TypesIcon.LANDING_NET_ICON}
        width={px(31.95)}
        style={{
          opacity: 0.5,
        }}
        height={px(24.73)}
        viewBox="5.7 2.8 31.95 24.73"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['landingNet'],
    conditionsUnInclude: [],
  },
  CAGE_ICON: {
    icon: (
      <Icon
        type={TypesIcon.CAGE_ICON}
        width={px(35.54)}
        style={{
          opacity: 0.5,
        }}
        height={px(22.4)}
        viewBox="0 0 35.54 22.4"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['cage'],
    conditionsUnInclude: [],
  },
  FLOAT_ICON: {
    icon: (
      <Icon
        type={TypesIcon.FLOAT_ICON}
        width={px(32.3)}
        style={{
          opacity: 0.5,
        }}
        height={px(30.98)}
        viewBox="0 0 32.3 30.98"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['float'],
    conditionsUnInclude: [],
  },
  INSTRUCTOR_ICON: {
    icon: (
      <Icon
        type={TypesIcon.INSTRUCTOR_ICON}
        width={px(34.07)}
        style={{
          opacity: 0.5,
        }}
        height={px(23.53)}
        viewBox="0 0 34.07 23.53"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['instructor'],
    conditionsUnInclude: [],
  },
  GRILL_ICON: {
    icon: (
      <Icon
        type={TypesIcon.GRILL_ICON}
        width={px(30.31)}
        style={{
          opacity: 0.5,
        }}
        height={px(31.8)}
        viewBox="0 0 30.31 31.8"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['grill'],
    conditionsUnInclude: [],
  },
  LURE_ICON: {
    icon: (
      <Icon
        style={{
          opacity: 0.5,
        }}
        type={TypesIcon.LURE_ICON}
        width={px(27)}
        height={px(24)}
        viewBox="0 0 27 24"
      />
    ),
    type: [LocationTypes.SERVICE],
    conditions: ['lure1', 'lure2', 'lure3', 'lure4', 'lure5', 'lure6', 'lure7'],
    conditionsUnInclude: [],
  },
  ICE_ICON: {
    icon: (
      <Icon
        style={{
          opacity: 0.5,
        }}
        type={TypesIcon.ICE_ICON}
        width={px(35)}
        height={px(32)}
        viewBox="0 0 35 32"
      />
    ),
    type: [LocationTypes.FISHING],
    conditions: ['winterFromIce'],
    conditionsUnInclude: [],
    label: 'winter_from_ice',
  },
};

export const TariffPriceType = {
  DAY: 'ДЕНЬ',
  TWHOUR: 'СУТКИ',
  NIGHT: 'НОЧЬ',
  HOUR: 'ЧАС',
};

export const SectorTypes = [
  {
    id: 1,
    icon: (
      <Icon
        type={TypesIcon.SHORE}
        style={{ opacity: 0.5 }}
        width={px(31)}
        height={px(29)}
        viewBox="0 0 31 29"
      />
    ),
    title: ['МОСТИК', 'ПАНТОН', 'БЕРЕГ', '...'],
  },
  {
    id: 2,
    icon: (
      <CanopyIcon
        style={{
          height: px(27),
          width: px(35),
          color: '#FFFFFF',
        }}
      />
    ),
    title: ['НАВЕС', 'ШАТЕР', 'ЗОНТ', '...'],
  },
  {
    id: 3,
    icon: (
      <HouseIcon
        style={{
          height: px(31),
          width: px(27),
          color: '#FFFFFF',
        }}
      />
    ),
    title: ['ДОМИК', 'ЭКО-ДОМИК', 'ВАГОНЧИК', '...'],
  },
  {
    id: 4,
    icon: (
      <AlcoveIcon
        style={{
          height: px(27),
          width: px(35),
          color: '#FFFFFF',
        }}
      />
    ),
    title: ['БЕСЕДКА'],
  },
  {
    id: 5,
    icon: (
      <AWNING_ICON
        style={{
          width: px(33),
          height: px(28),
          color: '#FFFFFF',
        }}
      />
    ),
    title: ['САФАРИ -', 'ТЕНТ, ЛОДЖ', 'ПАЛАТКА'],
  },
  {
    id: 6,
    icon: <FREE_ZONE_ICON color={COLORS.white} />,
    title: ['Лови где', 'свободно'],
  },
  {
    id: 7,
    icon: <ShoreWithPlusIcon />,
    title: ['ВЫБОР ПО', 'ОБЪЕКТУ', 'Несколько', 'объектов'],
  },
  {
    id: 8,
    icon: (
      <Icon
        type={TypesIcon.CALENDAR_SELECTED}
        style={{ opacity: 0.5 }}
        viewBox="0 0 25 27.5"
        width={px(25)}
        height={px(27.5)}
        className="opacity-50"
      />
    ),
    title: ['ВЫБОР', 'ПО ДАТЕ'],
  },
  {
    id: 9,
    icon: (
      <COTTAGE_ICON
        style={{
          width: px(40),
          height: px(27),
          color: '#FFFFFF',
        }}
      />
    ),
    title: ['КОТТЕДЖ', 'в синей рамке', '(выбор)'],
  },
  {
    id: 10,
    icon: (
      <HOTEL_ICON
        style={{
          height: px(34.262),
          width: px(29.446),
          color: '#FFFFFF',
        }}
      />
    ),
    title: ['ОТЕЛЬ'],
  },
  {
    id: 11,
    icon: (
      <BATH_ICON
        style={{
          height: px(33),
          width: px(36),
          color: '#FFFFFF',
        }}
      />
    ),
    title: ['БАНЯ', 'САУНА', '...'],
  },
  {
    id: 12,
    icon: (
      <ICE_ICON
        style={{
          width: px(35),
          height: px(32),
          color: '#FFFFFF',
        }}
      />
    ),
    title: ['Зимняя', 'рыбалка', 'со льда'],
  },
  {
    id: 13,
    icon: (
      <Icon
        type={TypesIcon.SHIP_ICON}
        style={{ opacity: 0.5 }}
        width={px(33.53)}
        height={px(14.42)}
        viewBox="0 0 33.53 14.42"
      />
    ),
    title: ['Со своим', 'корабликом'],
  },
  {
    id: 14,
    icon: <RentalShipIcon width={px(33.53)} height={px(20.42)} viewBox="0 0 33.53 14.42" />,
    title: ['Аренда', 'кораблика'],
  },
  {
    id: 15,
    icon: (
      <Icon
        type={TypesIcon.BOAT_ICON}
        style={{ opacity: 0.5 }}
        width={px(37.23)}
        height={px(30.19)}
        viewBox="0 0 37.23 30.19"
      />
    ),
    title: ['Со своей', 'лодкой'],
  },
  {
    id: 16,
    icon: <RentalBoatIcon width={px(37.23)} height={px(30.19)} viewBox="0 0 37.23 30.19" />,
    title: ['Прокат', 'лодки'],
  },
  {
    id: 17,
    icon: (
      <Icon
        type={TypesIcon.FISH_MAT_ICON}
        style={{ opacity: 0.5 }}
        width={px(27.95)}
        height={px(18.49)}
        viewBox="0 0 27.95 18.49"
      />
    ),
    title: ['Аренда мата', 'для рыбы'],
  },
  {
    id: 18,
    icon: (
      <Icon
        type={TypesIcon.FISHING_ROD_ICON}
        style={{ opacity: 0.5 }}
        width={px(33.72)}
        height={px(23.67)}
        viewBox="0 0 33.72 23.67"
      />
    ),
    title: ['Аренда', 'удилища'],
  },
  {
    id: 19,
    icon: (
      <Icon
        type={TypesIcon.SPINNING_ICON}
        style={{ opacity: 0.5 }}
        width={px(29.05)}
        height={px(30.99)}
        viewBox="0 0 29.05 30.99"
      />
    ),
    title: ['Аренда спиннинга'],
  },
  {
    id: 20,
    icon: <LANDING_NET_ICON style={{ color: 'white', transform: 'rotate(-45deg)' }} />,
    title: ['Аренда подсака'],
  },
  {
    id: 21,
    icon: (
      <Icon
        type={TypesIcon.CAGE_ICON}
        width={px(35.54)}
        style={{ opacity: 0.5 }}
        height={px(22.4)}
        viewBox="0 0 35.54 22.4"
      />
    ),
    title: ['Садок'],
  },
  {
    id: 22,
    icon: (
      <Icon
        type={TypesIcon.FLOAT_ICON}
        width={px(32.3)}
        style={{ opacity: 0.5 }}
        height={px(30.98)}
        viewBox="0 0 32.3 30.98"
      />
    ),
    title: ['Аренда марк. поплавка'],
  },
  {
    id: 23,
    icon: (
      <Icon
        type={TypesIcon.INSTRUCTOR_ICON}
        style={{ opacity: 0.5 }}
        width={px(35.54)}
        height={px(22.4)}
        viewBox="0 0 35.54 22.4"
      />
    ),
    title: ['Инструктор'],
  },
  {
    id: 24,
    icon: (
      <Icon
        type={TypesIcon.GRILL_ICON}
        style={{ opacity: 0.5 }}
        width={px(32.3)}
        height={px(30.98)}
        viewBox="0 0 32.3 30.98"
      />
    ),
    title: ['Аренда мангала'],
  },
  {
    id: 25,
    icon: (
      <Icon
        type={TypesIcon.LURE_ICON}
        style={{ opacity: 0.5 }}
        width={px(27)}
        height={px(24)}
        viewBox="0 0 27 24"
      />
    ),
    title: ['Прикормка'],
  },
];

export const Tariffs = [
  {
    id: 1,
    tariffCard: (
      <TariffCard
        price="2500"
        isSunActive
        startTime="06:00"
        endTime="19:00"
        typeTime="ДЕНЬ"
        priceColor="#0A84FE"
        bgClassName="#000"
        borderColor="#444444"
      />
    ),
  },
  {
    id: 2,
    tariffCard: (
      <TariffCard
        price="7500"
        isSunActive
        startTime="12:00"
        endTime="11:00"
        typeTime="СУТКИ"
        priceColor="#0A84FE"
        bgClassName="#000"
        borderColor="#0A84FE"
      />
    ),
  },
  {
    id: 3,
    tariffCard: (
      <TariffCard
        price="2000"
        isSunActive
        startTime="18:00"
        endTime="09:00"
        typeTime="НОЧЬ"
        priceColor="#0A84FE"
        bgClassName="#000"
        borderColor="#444444"
      />
    ),
  },
  {
    id: 4,
    tariffCard: (
      <TariffCard
        price="500"
        isSunActive
        startTime="06:00"
        endTime="19:00"
        typeTime="ЧАС"
        priceColor="#0A84FE"
        bgClassName="#000"
        borderColor="#444444"
      />
    ),
  },
  {
    id: 5,
    tariffCard: (
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          color: 'white',
          opacity: 0.5,
          fontWeight: 400,
          width: px(160),
          paddingLeft: px(10),
        }}
      >
        Периоды - тарифы. Время: заезд - выезд Стоимость от: минимальная на водоеме , согласно
        тарифам
      </p>
    ),
  },
];

export const IconsTypes = [
  {
    id: 1,
    icon: <Icon type={TypesIcon.INFO_CURSIVE} width={px(17)} height={px(25)} viewBox="0 0 17 25" />,
    title: ['ИНФОРМАЦИЯ', 'Заказ согласно', 'выбранным условиям'],
  },
  {
    id: 2,
    icon: (
      <Icon
        type={TypesIcon.EYE_OPEN}
        width={px(26.47)}
        height={px(16.87)}
        className="text-[#0A84FE]"
        viewBox="0 0 26.47 16.87"
      />
    ),
    title: ['ПРОСМОТР', 'Описание и', 'условия'],
  },
  {
    id: 3,
    icon: (
      <Icon
        type={TypesIcon.RUB}
        width={px(24)}
        height={px(24)}
        className="text-[#0A84FE]"
        viewBox="0 0 24 24"
      />
    ),
    title: ['ОФОРМЛЕНИЕ', 'Переход к оплате', 'и бронированию'],
  },
  {
    id: 4,
    icon: (
      <Icon
        type={TypesIcon.GROUP}
        width={px(30.783)}
        height={px(30.783)}
        viewBox="0 0 30.783 30.783"
      />
    ),
    title: ['ВЫДЕЛИТЬ', 'Выбрать все объекты', 'сразу'],
  },
  {
    id: 5,
    icon: (
      <Icon
        type={TypesIcon.ERASER}
        width={px(29.516)}
        height={px(23.866)}
        viewBox="0 0 29.516 23.866"
      />
    ),
    title: ['ОЧИСТИТЬ', 'Удалить', 'навсегда'],
  },
  {
    id: 6,
    icon: (
      <img
        src={'/assets/images/schema.webp'}
        alt="schema"
        style={{ width: px(50), height: px(50) }}
      />
    ),
    title: ['СХЕМА', 'Размещение', 'объекта на карте'],
  },
  {
    id: 7,
    icon: <Icon type={TypesIcon.HAND} width={px(19.34)} height={px(26)} viewBox="0 0 19 26" />,
    title: ['ЗАПРОС', 'Заявка на получение', 'карты,…'],
  },
  {
    id: 8,
    icon: (
      <Icon
        type={TypesIcon.SURPRISE}
        width={px(23.07)}
        height={px(22.972)}
        viewBox="0 0 23.072 22.972"
      />
    ),
    title: ['ВРУЧИТЬ', 'Подарить,', 'присвоить,…'],
  },
  {
    id: 9,
    icon: (
      <Icon
        type={TypesIcon.ADD_PLUS}
        width={px(26.95)}
        height={px(26.95)}
        viewBox="0 0 26.95 26.95"
        fill="#0A84FE"
        className="text-[#0A84FE]"
      />
    ),
    title: ['СОЗДАТЬ', 'Добавить,', 'создать новое'],
  },
  {
    id: 10,
    icon: (
      <Icon
        type={TypesIcon.LIST}
        width={px(23.113)}
        height={px(16.403)}
        viewBox="0 0 23.113 16.403"
      />
    ),
    title: ['СПИСОК', 'Отобразить', 'списком'],
  },
  {
    id: 11,
    icon: (
      <Icon
        type={TypesIcon.SEARCH}
        width={px(22.357)}
        height={px(22.357)}
        viewBox="0 0 22.357 22.357"
      />
    ),
    title: ['ПОИСК', 'Найти в', 'разделе, сайте'],
  },
  {
    id: 12,
    icon: (
      <Icon
        type={TypesIcon.STAR}
        width={px(27.5)}
        height={px(26.233)}
        viewBox="0 0 27.5 26.233"
        fill="#0A84FE"
      />
    ),
    title: ['ИЗБРАННОЕ', 'Отложить', 'на будущее'],
  },
  {
    id: 13,
    icon: (
      <Icon
        type={TypesIcon.PENSIL}
        width={px(18.51)}
        height={px(23.873)}
        viewBox="0 0 18.51 23.873"
        fill="#0A84FE"
      />
    ),
    title: ['РЕДАКТИРОВАТЬ', 'Изменить или создать', 'текст, условия,…'],
  },
  {
    id: 14,
    icon: (
      <Icon
        type={TypesIcon.ACCESS}
        width={px(24.703)}
        height={px(26.238)}
        viewBox="0 0 24.703 26.238"
        fill="#0A84FE"
      />
    ),
    title: ['ДОПУСК', 'Создать', 'права, условия'],
  },
  {
    id: 15,
    icon: <Icon type={TypesIcon.BLUE_PRICE} width={px(24)} height={px(267)} viewBox="0 0 24 27" />,
    title: ['ОПЛАТА', 'Добавить,', 'создать, править'],
  },
  {
    id: 16,
    icon: (
      <Icon
        type={TypesIcon.RESEND}
        width={px(28.061)}
        height={px(24.604)}
        viewBox="0 0 28.061 24.604"
      />
    ),
    title: ['ПЕРЕСЛАТЬ', 'Отправить', 'по адресу'],
  },
  {
    id: 17,
    icon: (
      <Icon
        type={TypesIcon.SORT}
        width={px(25)}
        height={px(24)}
        viewBox="0 0 25 24"
        className="text-[#0A84FE]"
      />
    ),
    title: ['СОРТИРОВАТЬ', 'Отобразить', 'по условиям'],
  },
  {
    id: 18,
    icon: (
      <Icon
        type={TypesIcon.SMALLBASKET}
        width={px(20.5)}
        height={px(25.231)}
        viewBox="0 0 20.5 25.231"
      />
    ),
    title: ['УДАЛИТЬ', 'Навсегда с', 'подтверждением'],
  },
  {
    id: 19,
    icon: (
      <Icon
        type={TypesIcon.CONFIRM}
        width={px(19.59)}
        height={px(24.806)}
        viewBox="0 0 19.59 24.806"
      />
    ),
    title: ['ПОДТВЕРДИТЬ', 'Закрепить', 'изменения'],
  },
  {
    id: 20,
    icon: (
      <Icon
        type={TypesIcon.GALLERY}
        width={px(26.827)}
        height={px(23.512)}
        viewBox="0 0 26.827 23.512"
        fill="#0A84FE"
      />
    ),
    title: ['ПРИКРЕПИТЬ', 'Добавить', 'фото, видео, …'],
  },
  {
    id: 21,
    icon: <Icon type={TypesIcon.DOWNLOAD} width={px(23)} height={px(28.5)} viewBox="0 0 23 28.5" />,
    title: ['СКАЧАТЬ', 'Сохранить или', 'отправить копию'],
  },
  {
    id: 22,
    icon: <Icon type={TypesIcon.SEND} width={px(23)} height={px(28.5)} viewBox="0 0 23 28.5" />,
    title: ['ОТПРАВИТЬ', 'Поделиться', 'в соц. сетях'],
  },
  {
    id: 23,
    icon: (
      <Icon
        type={TypesIcon.ROUNDED_RETURN}
        width={px(28.451)}
        height={px(26.164)}
        viewBox="0 0 28.451 26.164"
      />
    ),
    title: ['СБРОСИТЬ', 'Очистить', 'условия'],
  },
  {
    id: 24,
    icon: (
      <Icon
        type={TypesIcon.SETTINGS_FILTER}
        width={px(20)}
        height={px(19)}
        viewBox="0 0 20 19"
        fill="white"
      />
    ),
    title: ['ФИЛЬТР', 'Выбрать', 'условия'],
  },
  {
    id: 25,
    icon: (
      <Icon type={TypesIcon.HORIZONTAL} width={px(29.307)} height={px(8)} viewBox="0 0 29.307 8" />
    ),
    title: ['ГОРИЗОНТАЛЬНО', 'Расположение', 'объектов'],
  },
  {
    id: 26,
    icon: (
      <Icon
        type={TypesIcon.HORIZONTAL}
        width={px(29.307)}
        height={px(8)}
        viewBox="0 0 29.307 8"
        className="rotate-90"
      />
    ),
    title: ['ВЕРТИКАЛЬНО', 'Расположение', 'объектов'],
  },
  {
    id: 27,
    icon: (
      <Icon
        type={TypesIcon.MOVE_TO_ANOTHER_GROUP}
        width={px(26.215)}
        height={px(30.616)}
        viewBox="0 0 26.215 30.616"
      />
    ),
    title: ['ПЕРЕХОД', 'Перемещение из', 'группы в группу'],
  },
  {
    id: 28,
    icon: (
      <Icon
        type={TypesIcon.ALPHABET}
        width={px(8.939)}
        height={px(40.957)}
        viewBox="0 0 8.939 40.957"
      />
    ),
    title: ['ПОКАЗАТЬ', 'Активные в группах'],
  },
  {
    id: 29,
    icon: (
      <Icon type={TypesIcon.REMOVE_ALPHABET} width={px(26)} height={px(41)} viewBox="0 0 26 41" />
    ),
    title: ['СКРЫТЬ', 'Неактивные в', 'группах'],
  },
  {
    id: 30,
    icon: (
      <Icon
        type={TypesIcon.CALENDAR_GRID}
        width={px(26.09)}
        height={px(27.72)}
        viewBox="0 0 26.09 27.72"
      />
    ),
    title: ['КАЛЕНДАРЬ', 'Календарная', 'сетка'],
  },
  {
    id: 31,
    icon: (
      <Icon
        type={TypesIcon.CALENDAR}
        width={px(25.777)}
        height={px(27.496)}
        viewBox="0 0 25.777 27.496"
      />
    ),
    title: ['КАЛЕНДАРЬ', 'Выбор периода', 'по датам'],
  },
  {
    id: 32,
    icon: (
      <Icon
        type={TypesIcon.FIRST}
        width={px(8.734)}
        height={px(22.859)}
        viewBox="0 0 8.734 22.859"
      />
    ),
    title: ['ГЛАВНАЯ', 'Поставить', 'на 1-е место'],
  },
  {
    id: 33,
    icon: (
      <div
        className="flex items-center justify-center"
        style={{ width: px(30), height: px(30), borderRadius: px(15), backgroundColor: '#FE00FF' }}
      >
        <Icon
          type={TypesIcon.INFO_CURSIVE_WHITE}
          width={px(12.672)}
          height={px(19.136)}
          viewBox="0 0 12.672 19.136"
        />
      </div>
    ),
    title: ['МЕТКА', 'Обозначить', 'Соревнование'],
  },
];

export const CheckoutTime = {
  '30 минут': 30,
  '1 час': 60,
  '2 часа': 120,
  '3 часа': 180,
  '4 часа': 240,
  '5 часов': 300,
  '6 часов': 360,
  '7 часов': 420,
  '8 часов': 480,
  '9 часов': 540,
  '10 часов': 600,
  '11 часов': 660,
  '12 часов': 720,
  '13 часов': 780,
  '14 часов': 840,
  '15 часов': 900,
  '16 часов': 960,
  '17 часов': 1020,
  '18 часов': 1080,
  '19 часов': 1140,
  '20 часов': 1200,
  '21 час': 1260,
  '22 часа': 1320,
  '23 часа': 1380,
  '24 часа': 1440,
};

export const PageTypes = {
  OWNERREST: 'OWNERREST',
  OWNERFISHING: 'OWNERFISHING',
};

export default {
  LocationTypes,
  IconsType,
  TariffPriceType,
  SectorTypes,
  Tariffs,
  IconsTypes,
  PlaceTypes,
  CategoryTypes,
  TariffsTypes,
  IMPORTANT_RULES_ARRAY,
  PeriodType,
  ReservationsTypes,
  ReservationStatusForMenu,
  FishingOffer,
  ArrayOfOffersClient,
  ArrayOfOffersOwnerFishing,
  ArrayOfOffersOwnerRest,
};
