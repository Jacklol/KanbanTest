import { AquaZoneLocalization } from '@/new-architecture/constants/booking-characteristics-localization/aquazone';
import { DisciplinesLocalization } from '@/new-architecture/constants/booking-characteristics-localization/disciplines';
import { DiscountsLocalization } from '@/new-architecture/constants/booking-characteristics-localization/discounts';
import { FishSpeciesLocalization } from '@/new-architecture/constants/booking-characteristics-localization/fish-species';
import { FishingAdditionalConditions } from '@/new-architecture/constants/booking-characteristics-localization/fishing-additional-conditions';
import { FishingConditionsLocalization } from '@/new-architecture/constants/booking-characteristics-localization/fishing-conditions';
import { FishingDestinationsLocalization } from '@/new-architecture/constants/booking-characteristics-localization/fishing-destinations';
import { FishingTypesLocalization } from '@/new-architecture/constants/booking-characteristics-localization/fishing-types';
import { LandscapeLocalization } from '@/new-architecture/constants/booking-characteristics-localization/landscape';
import { PaymentTypesLocalization } from '@/new-architecture/constants/booking-characteristics-localization/payment-types';
import { RecreationalServicesLocalization } from '@/new-architecture/constants/booking-characteristics-localization/recreation-services';

export const PriceType = {
  TWHOUR: 'СУТКИ',
  DAY: 'ДЕНЬ',
  NIGHT: 'НОЧЬ',
  HOUR: 'ЧАС',
};

export const LocationTypes = {
  FISHING: 'FISHING',
  REST: 'REST',
  SERVICE: 'SERVICE',
};

export const landscape = [
  { label: LandscapeLocalization.FIELD, value: 'field' },
  { label: LandscapeLocalization.TREE, value: 'tree' },
  { label: LandscapeLocalization.TREES, value: 'trees' },
  { label: LandscapeLocalization.FOREST, value: 'forest' },
  { label: LandscapeLocalization.LAWN, value: 'lawn' },
  { label: LandscapeLocalization.HILL, value: 'hill' },
  { label: LandscapeLocalization.LOWLAND, value: 'lowland' },
];

export const shore = [
  { label: 'FREE ZONE', value: 'free' },
  { label: 'ЗИМНЯЯ СО ЛЬДА', value: 'winterFromIce' },
  { label: 'Мостик', value: 'bridge' },
  { label: 'Понтон', value: 'pontoon' },
  { label: 'Английский берег', value: 'english' },
  { label: 'Дикий берег', value: 'wild' },
];

export const conditionsSector = [
  { id: 1, label: FishingConditionsLocalization.PARKING, value: 'parking' },
  { id: 2, label: FishingConditionsLocalization.ELECTRICITY, value: 'electricity' },
  { id: 3, label: FishingConditionsLocalization.WIFI, value: 'wifi' },
  { id: 4, label: FishingConditionsLocalization.VIDEO, value: 'video' },
  { id: 5, label: FishingConditionsLocalization.TOILET, value: 'toilet' },
  { id: 6, label: FishingConditionsLocalization.CLEANING, value: 'cleaning' },
];

export const sectorsLoacationFishing = [
  { label: 'Навес, шатер, зонт, ...', value: 'tent' },
  { label: 'Беседка', value: 'alcove' },
  { label: 'Домик', value: 'house' },
  { label: 'Эко-Домик', value: 'ecoHouse' },
  { label: 'Вагончик', value: 'trailer' },
  { label: 'Сафари - тент, лодж, ...', value: 'safari' },
  { label: 'Коттедж', value: 'cottage' },
  { label: 'Баня, сауна, ...', value: 'bath' },
];

export const sectorsLoacationRest = [
  { label: 'Отель', value: 'hotel' },
  { label: 'Коттедж', value: 'cottage' },
  { label: 'Домик', value: 'house' },
  { label: 'Эко - Домик', value: 'ecoHouse' },
  { label: 'Беседка', value: 'alcovObject' },
  { label: 'Сафари - тент, лодж, ...', value: 'safariTent' },
  { label: 'Баня, сауна, ...', value: 'bath' },
];

export const disciplines = [
  { label: DisciplinesLocalization.CARP_FISHING, value: 'carpfishing' },
  { label: DisciplinesLocalization.TROUT_FISHING, value: 'troutFishing' },
  { label: DisciplinesLocalization.FIDER, value: 'fider' },
  { label: DisciplinesLocalization.MATCH, value: 'match' },
  { label: DisciplinesLocalization.FLOAT, value: 'float' },
  { label: DisciplinesLocalization.SPINNING_SHORE, value: 'spinningShore' },
  { label: DisciplinesLocalization.SPINNING_BOAT, value: 'spinningBoat' },
  { label: DisciplinesLocalization.TROLLING, value: 'trolling' },
  { label: DisciplinesLocalization.JIG, value: 'jig' },
  { label: DisciplinesLocalization.KVOCK, value: 'kvock' },
  { label: DisciplinesLocalization.FOR_LIVE_BAIT, value: 'forLiveBait' },
  { label: DisciplinesLocalization.FLY_FISHING, value: 'flyFishing' },
  { label: DisciplinesLocalization.TENKARA, value: 'tenkara' },
  { label: DisciplinesLocalization.HERABUNA, value: 'herabuna' },
  { label: DisciplinesLocalization.TANAGO, value: 'tanago' },
  { label: DisciplinesLocalization.SPEAR_FISHING, value: 'spearfishing' },
];

export const typesOfFishingDestinations = [
  { label: FishingDestinationsLocalization.PAY, value: 'pay' },
  { label: FishingDestinationsLocalization.TROFEI, value: 'trofei' },
  { label: FishingDestinationsLocalization.WINTER, value: 'winter' },
  { label: FishingDestinationsLocalization.CITY, value: 'city' },
  { label: FishingDestinationsLocalization.WILD_PLACE, value: 'wildPlace' },
  { label: FishingDestinationsLocalization.RIVER, value: 'river' },
  { label: FishingDestinationsLocalization.RIVER_BOAT, value: 'riverBoat' },
  { label: FishingDestinationsLocalization.LAKE, value: 'lake' },
  { label: FishingDestinationsLocalization.LAKE_BOAT, value: 'lakeBoat' },
  { label: FishingDestinationsLocalization.SEA, value: 'sea' },
  { label: FishingDestinationsLocalization.SEA_SEA, value: 'seaSea' },
  { label: FishingDestinationsLocalization.SUDA, value: 'suda' },
  { label: FishingDestinationsLocalization.RIFS, value: 'rifs' },
];

export const fishingTypes = [
  { label: FishingTypesLocalization.SPORT, value: 'sport' },
  { label: FishingTypesLocalization.LOVE, value: 'love' },
];

export const additionalConditionsForFishing = [
  { label: FishingAdditionalConditions.BOAT, value: 'boat' },
  { label: FishingAdditionalConditions.YOUR_BOAT, value: 'yourBoat' },
  { label: FishingAdditionalConditions.YOUR_TENT, value: 'yourTent' },
];

export const typesOfFish = [
  { label: FishSpeciesLocalization.CARP, value: 'carp' },
  { label: FishSpeciesLocalization.SAZAN, value: 'sazan' },
  { label: FishSpeciesLocalization.WHITE_AMUR, value: 'whiteAmur' },
  { label: FishSpeciesLocalization.BLACK_AMUR, value: 'blackAmur' },
  { label: FishSpeciesLocalization.COMMON_CATFISH, value: 'commonCatfish' },
  { label: FishSpeciesLocalization.CHANNEL_CATFISH, value: 'channelCatfish' },
  { label: FishSpeciesLocalization.SILVER_CARP, value: 'silverCarp' },
  { label: FishSpeciesLocalization.RAINBOW_TROUT, value: 'rainbowTrout' },
  { label: FishSpeciesLocalization.GOLDEN_TROUT, value: 'goldenTrout' },
  { label: FishSpeciesLocalization.PIKE, value: 'pike' },
  { label: FishSpeciesLocalization.STURGEON, value: 'sturgeon' },
  { label: FishSpeciesLocalization.BELUGA_STURGEON, value: 'belugaSturgeon' },
  { label: FishSpeciesLocalization.TENCH, value: 'tench' },
  { label: FishSpeciesLocalization.SIG, value: 'sig' },
  { label: FishSpeciesLocalization.ZANDER, value: 'zander' },
  { label: FishSpeciesLocalization.CRUCIAN_CARP, value: 'crucianCarp' },
  { label: FishSpeciesLocalization.PERCH, value: 'perch' },
  { label: FishSpeciesLocalization.ROACH, value: 'roach' },
  { label: FishSpeciesLocalization.BREAM, value: 'bream' },
  { label: FishSpeciesLocalization.EUROPEAN_CHUB, value: 'EuropeanChub' },
  { label: FishSpeciesLocalization.TAIMEN, value: 'taimen' },
  { label: FishSpeciesLocalization.SALMON, value: 'salmon' },
  { label: FishSpeciesLocalization.GRAYLING, value: 'grayling' },
  { label: FishSpeciesLocalization.NELMA, value: 'nelma' },
  { label: FishSpeciesLocalization.PLOTVA, value: 'plotva' },
  { label: FishSpeciesLocalization.MUKSUN, value: 'muksun' },
  { label: FishSpeciesLocalization.VENDACE, value: 'vendace' },
  { label: FishSpeciesLocalization.RUFFE, value: 'ruffe' },
  { label: FishSpeciesLocalization.SEA_BREAM, value: 'seaBream' },
  { label: FishSpeciesLocalization.CRAPPIE, value: 'crappie' },
  { label: FishSpeciesLocalization.MARLIN, value: 'marlin' },
  { label: FishSpeciesLocalization.YELLOWTAIL, value: 'yellowtail' },
  { label: FishSpeciesLocalization.WAHOO, value: 'wahoo' },
  { label: FishSpeciesLocalization.DORADO, value: 'dorado' },
  { label: FishSpeciesLocalization.CUBERA_SNAPPER, value: 'cuberaSnapper' },
  { label: FishSpeciesLocalization.RED_SNAPPER, value: 'redSnapper' },
  { label: FishSpeciesLocalization.SNOOK, value: 'snook' },
  { label: FishSpeciesLocalization.PERMIT, value: 'permit' },
  { label: FishSpeciesLocalization.TUNA, value: 'tuna' },
  { label: FishSpeciesLocalization.FLOUNDER, value: 'flounder' },
  { label: FishSpeciesLocalization.COBIA, value: 'cobia' },
  { label: FishSpeciesLocalization.KING_MACKEREL, value: 'kingMackerel' },
  { label: FishSpeciesLocalization.MULLET, value: 'mullet' },
  { label: FishSpeciesLocalization.AMBERJACK, value: 'amberjack' },
  { label: FishSpeciesLocalization.TRIGGERFISH, value: 'triggerfish' },
  { label: FishSpeciesLocalization.YELLOWFIN_GROUPER, value: 'yellowfinGrouper' },
  { label: FishSpeciesLocalization.SAILFISH, value: 'sailfish' },
  { label: FishSpeciesLocalization.SPECKLED_TROUT, value: 'speckledTrout' },
  { label: FishSpeciesLocalization.BARRACUDA, value: 'barracuda' },
  { label: FishSpeciesLocalization.BONITO, value: 'bonito' },
  { label: FishSpeciesLocalization.SPINNER_SHARK, value: 'spinnerShark' },
  { label: FishSpeciesLocalization.BLACKTIP_SHARK, value: 'blacktipShark' },
];

export const typesOfAquaZones = [
  { label: AquaZoneLocalization.POOL, value: 'pool' },
  { label: AquaZoneLocalization.WATERFALL, value: 'waterFall' },
  { label: AquaZoneLocalization.TO_RIVER, value: 'toRiver' },
  { label: AquaZoneLocalization.GEIZER, value: 'geizer' },
  { label: AquaZoneLocalization.HYDRO_MASSAGE, value: 'hydroMassage' },
  { label: AquaZoneLocalization.GORKA, value: 'gorka' },
  { label: AquaZoneLocalization.JACUSI, value: 'jacusi' },
  { label: AquaZoneLocalization.SHOWER_AREA, value: 'showerAqua' },
  { label: AquaZoneLocalization.CUPEL, value: 'cupel' },
  { label: AquaZoneLocalization.ICE_POOL, value: 'icePool' },
  { label: AquaZoneLocalization.SEA_SPA, value: 'seaSpa' },
  { label: AquaZoneLocalization.WARM_POOL, value: 'wormPool' },
  { label: AquaZoneLocalization.USHAT, value: 'ushat' },
  { label: AquaZoneLocalpization.CHAN, value: 'chan' },
];

export const recreationalServices = [
  { label: RecreationalServicesLocalization.AROMA, value: 'aroma' },
  { label: RecreationalServicesLocalization.AUDIO_VIDEO, value: 'audioVideo' },
  { label: RecreationalServicesLocalization.BATH_ACCESSORIES, value: 'bathAccessories' },
  { label: RecreationalServicesLocalization.BAR, value: 'bar' },
  { label: RecreationalServicesLocalization.FREE_WIFI, value: 'freeWiFi' },
  { label: RecreationalServicesLocalization.BROOM, value: 'dust' },
  { label: RecreationalServicesLocalization.HEARTH, value: 'hearth' },
  { label: RecreationalServicesLocalization.CONDITIONER_FOR_REST, value: 'conditionerForRest' },
  { label: RecreationalServicesLocalization.SUMMER_HOUSE, value: 'summerHouse' },
  { label: RecreationalServicesLocalization.GRILL, value: 'grill' },
  { label: RecreationalServicesLocalization.PARKING_FOR_REST, value: 'parkingForRest' },
  { label: RecreationalServicesLocalization.YOUR_FOOD, value: 'yourFood' },
  { label: RecreationalServicesLocalization.SUNROOM, value: 'sunroom' },
  { label: RecreationalServicesLocalization.POOL, value: 'billiards' },
  { label: RecreationalServicesLocalization.TENISS, value: 'tennis' },
  { label: RecreationalServicesLocalization.RUBBER, value: 'rubber' },
  { label: RecreationalServicesLocalization.BOARD_GAMES, value: 'boardgame' },
];

export const services = [
  { label: 'Прокат лодки', value: 'boat' },
  { label: 'Со своей лодкой', value: 'myBoat' },
  { label: 'Аренда кораблика', value: 'dinghy' },
  { label: 'Со своим корабликом', value: 'myDinghy' },
  { label: 'Аренда мата для рыбы', value: 'fishMat' },
  { label: 'Аренда удилища', value: 'fishingRod' },
  { label: 'Аренда спиннинга', value: 'spinning' },
  { label: 'Аренда подсака', value: 'landingNet' },
  { label: 'Садок', value: 'cage' },
  { label: 'Аренда маркер. поплавка', value: 'float' },
  { label: 'Инструктор', value: 'instructor' },
  { label: 'Аренда мангала', value: 'grill' },
  { label: 'Прикормка № 1', value: 'lure1' },
  { label: 'Прикормка № 2', value: 'lure2' },
  { label: 'Прикормка № 3', value: 'lure3' },
  { label: 'Прикормка № 4', value: 'lure4' },
  { label: 'Прикормка № 5', value: 'lure5' },
  { label: 'Прикормка № 6', value: 'lure6' },
  { label: 'Прикормка № 7', value: 'lure7' },
];

export const paymentTypes = [
  { label: PaymentTypesLocalization.CARD, value: 'card' },
  { label: PaymentTypesLocalization.MONEY, value: 'money' },
  { label: PaymentTypesLocalization.CASH, value: 'cash' },
];

export const discounts = [
  { label: DiscountsLocalization.CLUB_CARD, value: 'card' },
  { label: DiscountsLocalization.CERTIFICATE, value: 'cert' },
  { label: DiscountsLocalization.CLUB_CARD, value: 'club' },
  { label: DiscountsLocalization.PROMO_CODES, value: 'promo' },
  { label: DiscountsLocalization.TICKETS, value: 'ticket' },
];

export const accessConditions = [
  { label: 'Фото ваших выездов', value: 'tripsPhoto' },
  { label: 'Клубная карта', value: 'card' },
  { label: 'Рекомендации', value: 'recomendation' },
  { label: 'Спортивная команда', value: 'team' },
  { label: 'Спортивный клуб', value: 'club' },
  { label: 'Книжка спортсмена', value: 'book' },
];
