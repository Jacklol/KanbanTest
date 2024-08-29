import { AquaZoneLocalization } from '@/new-architecture/constants/booking-characteristics-localization/aquazone';
import { DisciplinesLocalization } from '@/new-architecture/constants/booking-characteristics-localization/disciplines';
import { FishingDestinationsLocalization } from '@/new-architecture/constants/booking-characteristics-localization/fishing-destinations';
import { FishingTypesLocalization } from '@/new-architecture/constants/booking-characteristics-localization/fishing-types';
import { LandscapeLocalization } from '@/new-architecture/constants/booking-characteristics-localization/landscape';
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

export const conditionsSector = [
  { id: 1, label: 'Стоянка у места ловли', value: 'parking' },
  { id: 2, label: 'Электричество', value: 'electricity' },
  { id: 3, label: 'Wi-Fi', value: 'wifi' },
  { id: 4, label: 'Видеонаблюдение', value: 'video' },
  { id: 5, label: 'Туалет', value: 'toilet' },
  { id: 6, label: 'Уборка мусора', value: 'cleaning' },
];

export const sectorsLoacationFishing = [
  { label: 'Навес, шатер, зонт,...', value: 'tent' },
  { label: 'Беседка', value: 'alcove' },
  { label: 'Домик', value: 'house' },
  { label: 'Эко-Домик', value: 'ecoHouse' },
  { label: 'Вагончик', value: 'trailer' },
  { label: 'Сафари - тент,лодж,...', value: 'safari' },
  { label: 'Коттедж', value: 'cottage' },
  { label: 'Баня, сауна, ...', value: 'bath' },
];

export const sectorsLoacationRest = [
  { label: 'Отель', value: 'hotel' },
  { label: 'Коттедж', value: 'cottage' },
  { label: 'Домик', value: 'house' },
  { label: 'Эко - Домик', value: 'ecoHouse' },
  { label: 'Беседка', value: 'alcovObject' },
  { label: 'Сафари - тент,лодж,...', value: 'safariTent' },
  { label: 'Баня,сауна,...', value: 'bath' },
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
  { label: 'Использовать кораблик', value: 'boat' },
  { label: 'Со своей лодкой', value: 'yourBoat' },
  { label: 'Со своей палаткой', value: 'yourTent' },
];

export const typesOfFish = [
  { label: 'Карп', value: 'carp' },
  { label: 'Сазан', value: 'sazan' },
  { label: 'Белый амур', value: 'whiteAmur' },
  { label: 'Черный амур', value: 'blackAmur' },
  { label: 'Сом обыковенный', value: 'commonCatfish' },
  { label: 'Сом канальный', value: 'channelCatfish' },
  { label: 'Толстолобик', value: 'silverCarp' },
  { label: 'Форель радужная', value: 'rainbowTrout' },
  { label: 'Форель золотая', value: 'goldenTrout' },
  { label: 'Щука', value: 'pike' },
  { label: 'Осетр', value: 'sturgeon' },
  { label: 'Белуга', value: 'belugaSturgeon' },
  { label: 'Линь', value: 'tench' },
  { label: 'Сиг', value: 'sig' },
  { label: 'Судак', value: 'zander' },
  { label: 'Карась', value: 'crucianCarp' },
  { label: 'Окунь', value: 'perch' },
  { label: 'Жерех', value: 'roach' },
  { label: 'Лещ', value: 'bream' },
  { label: 'Хариус европейский', value: 'EuropeanChub' },
  { label: 'Таймень', value: 'taimen' },
  { label: 'Налим', value: 'salmon' },
  { label: 'Язь', value: 'grayling' },
  { label: 'Нельма', value: 'nelma' },
  { label: 'Плотва', value: 'plotva' },
  { label: 'Муксун', value: 'muksun' },
  { label: 'Пелядь', value: 'vendace' },
  { label: 'Красноперка', value: 'ruffe' },
  { label: 'Морской карась', value: 'seaBream' },
  { label: 'Каранакс', value: 'crappie' },
  { label: 'Марлин', value: 'marlin' },
  { label: 'Желтохвост', value: 'yellowtail' },
  { label: 'Ваху', value: 'wahoo' },
  { label: 'Корифена (махи-махи)', value: 'dorado' },
  { label: 'Луциан-кубера', value: 'cuberaSnapper' },
  { label: 'Красный луциан', value: 'redSnapper' },
  { label: 'Снук', value: 'snook' },
  { label: 'Пермит', value: 'permit' },
  { label: 'Тунец', value: 'tuna' },
  { label: 'Камбала', value: 'flounder' },
  { label: 'Кобия', value: 'cobia' },
  { label: 'Королевская макрель', value: 'kingMackerel' },
  { label: 'Горбыль', value: 'mullet' },
  { label: 'Амберджек', value: 'amberjack' },
  { label: 'Рыба-петух', value: 'triggerfish' },
  { label: 'Желтопёрый групер', value: 'yellowfinGrouper' },
  { label: 'Парусник', value: 'sailfish' },
  { label: 'Пятнистая форель', value: 'speckledTrout' },
  { label: 'Барракуда', value: 'barracuda' },
  { label: 'Бонито', value: 'bonito' },
  { label: 'Спинорог', value: 'spinnerShark' },
  { label: 'Черноперая акула', value: 'blacktipShark' },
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
  { label: AquaZoneLocalization.CHAN, value: 'chan' },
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
  { label: 'Банковские карты', value: 'card' },
  { label: 'Денежные переводы', value: 'money' },
  { label: 'Наличная оплата', value: 'cash' },
];

export const discounts = [
  { label: 'Клубные Карты', value: 'card' },
  { label: 'Подарочные сертификаты', value: 'cert' },
  { label: 'Клубные Карты', value: 'club' },
  { label: 'Промокоды', value: 'promo' },
  { label: 'Купоны', value: 'ticket' },
];

export const accessConditions = [
  { label: 'Фото ваших выездов', value: 'tripsPhoto' },
  { label: 'Клубная карта', value: 'card' },
  { label: 'Рекомендации', value: 'recomendation' },
  { label: 'Спортивная команда', value: 'team' },
  { label: 'Спортивный клуб', value: 'club' },
  { label: 'Книжка спортсмена', value: 'book' },
];
