import { px } from '../Px';

export const faceIdPageConstant = [
  { id: '1', value: '1', isIcon: false, position: 'left' },
  { id: '2', value: '2', isIcon: false, position: 'center' },
  { id: '3', value: '3', isIcon: false, position: 'right' },
  { id: '4', value: '4', isIcon: false, position: 'left' },
  { id: '5', value: '5', isIcon: false, position: 'center' },
  { id: '6', value: '6', isIcon: false, position: 'right' },
  { id: '7', value: '7', isIcon: false, position: 'left' },
  { id: '8', value: '8', isIcon: false, position: 'center' },
  { id: '9', value: '9', isIcon: false, position: 'right' },
  { id: '10', value: 'Не могу войти', isIcon: false, isText: true, position: 'left' },
  { id: '0', value: '0', isIcon: false, position: 'center' },
  { id: '12', value: 'TOUCHID', isIcon: true, position: 'right' },
];

export const changeCodePageConstant = [
  { id: '1', value: '1', isIcon: false, position: 'left' },
  { id: '2', value: '2', isIcon: false, position: 'center' },
  { id: '3', value: '3', isIcon: false, position: 'right' },
  { id: '4', value: '4', isIcon: false, position: 'left' },
  { id: '5', value: '5', isIcon: false, position: 'center' },
  { id: '6', value: '6', isIcon: false, position: 'right' },
  { id: '7', value: '7', isIcon: false, position: 'left' },
  { id: '8', value: '8', isIcon: false, position: 'center' },
  { id: '9', value: '9', isIcon: false, position: 'right' },
  { id: '10', value: 'Продолжить', isIcon: false, isText: true, position: 'left' },
  { id: '0', value: '0', isIcon: false, position: 'center' },
  { id: '12', value: '', isIcon: true, position: 'right' },
];

export const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const appealsPage = [
  { id: 1, title: 'Финансовый отдел' },
  { id: 2, title: 'Отдел бронирования' },
  { id: 3, title: 'Отдел претензий' },
  { id: 4, title: 'Как улучшить' },
];

export const addCardPageOptions = [
  { id: 1, title: 'Номер карты', placeholder: 'XXXX XXXX XXXX XXXX', valueTitle: 'cardNumber' },
  {
    id: 2,
    title: 'Имя владельца как на карте',
    placeholder: 'Марина Мнишек',
    valueTitle: 'cardsOwnerName',
  },
  { id: 3, title: 'Дата окончания действия', placeholder: 'XX/XX', valueTitle: 'dataOfEnd' },
  { id: 4, title: 'Код безопасности в CVC', placeholder: 'XXX', valueTitle: 'safeCode' },
];

export const verifyFaceId = [
  {
    id: 1,
    title: 'Логин (номер телефона)',
    iconType: 'KEY',
    width: px(28.492),
    height: px(28.492),
    viewBox: '0 0 28.492 28.492',
    navigatePatch: 'change-phone',
    deleteCode: false,
  },
  {
    id: 2,
    title: 'Изменить код доступа',
    iconType: 'CHANGEKEY',
    width: px(31.658),
    height: px(29.215),
    viewBox: '0 0 31.658 29.215',
    navigatePatch: 'add-code',
    deleteCode: false,
  },
  {
    id: 3,
    title: 'Удалить код доступа',
    iconType: 'BIGBASKET',
    width: px(20.761),
    height: px(27.868),
    viewBox: '0 0 20.761 27.868',
    navigatePatch: 'sms',
    deleteCode: true,
  },
  {
    id: 4,
    title: 'История авторизаций',
    iconType: 'CLOCK',
    width: px(29.504),
    height: px(25.816),
    viewBox: '0 0 29.504 25.816',
    navigatePatch: 'history',
    deleteCode: false,
  },
];
export const notificationPageLinks = [
  {
    id: 1,
    title: 'Настройка СМС и    push-уведомлений     от сервиса',
    subTitle: '',
    iconType: 'NOTIFICATION',
    width: px(22.97),
    height: px(27.56),
    viewBox: '0 0 22.968 27.562',
    navigatePatch: '/sms',
  },
  {
    id: 2,
    title: 'Бронирования',
    subTitle: 'После события',
    iconType: 'GAMES',
    width: px(24.128),
    height: px(26.848),
    viewBox: '0 0 24.128 26.848',
    navigatePatch: '/sms',
  },
  {
    id: 3,
    title: 'Статистика',
    subTitle: 'Еженедельно',
    iconType: 'STATS',
    width: px(24.324),
    height: px(26.848),
    viewBox: '0 0 24.324 26.848',
    navigatePatch: '/sms',
  },
  {
    id: 4,
    title: 'Предложения',
    subTitle: 'Еженедельно',
    iconType: 'HOME',
    width: px(26.596),
    height: px(29.892),
    viewBox: '0 0 26.596 29.892',
    navigatePatch: '/sms',
  },
];

export const notificationPageBlockTitles = [
  { id: 1, title: 'Рассылка копий' },
  { id: 2, title: 'Выписки' },
];

export const regexPhone =
  /^((8|\+374|\+994|\+995|\+375|\+7|\+380|\+38|\+996|\+998|\+993)[\- ]?)?\(?\d{3,5}\)?[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}(([\- ]?\d{1})?[\- ]?\d{1})?$/;

export const mobilePageLinks = [
  {
    id: 1,
    name: 'Политика      конфиденциальности',
    iconName: 'SECURITY',
    width: 24.78,
    height: 29.05,
    viewBox: '0 0 26.128 30.074',
    link: 'settings-profile',
    paddingBottom: px(18),
  },
  {
    id: 2,
    name: 'Сбор статистики',
    iconName: 'ANALYTICS',
    width: 27.15,
    height: 27.15,
    viewBox: '0 0 27.145 27.145',
    link: 'verify-face-id',
    paddingBottom: px(42.4),
  },
  {
    id: 3,
    name: 'Кэширование данных',
    iconName: 'CASH',
    width: 27.19,
    height: 28.08,
    viewBox: '0 0 27.194 28.078',
    link: 'notification',
    paddingBottom: px(41.9),
  },
  {
    id: 4,
    name: 'О приложении',
    iconName: 'CHAT',
    width: 25.84,
    height: 23.22,
    viewBox: '0 0 25.843 23.218',
    link: 'settings-profile',
    paddingBottom: px(0),
  },
];

export const accountControlPageIcons = [
  { id: 1, type: 'PERSON', wight: 23.32, height: 20.01, viewBox: '0 0 20.226 23.012' },
  { id: 2, type: 'PLUS', wight: 19.78, height: 19.78, viewBox: '0 0 19.785 19.785' },
  { id: 3, type: 'PEOPLES', wight: 39.58, height: 25.13, viewBox: '0 0 39.58 25.131' },
];

export const blockTheAccountPageTimeData = [
  {
    id: 1,
    title: 'Начало периода',
    timeTitle: 'Время',
    dataTitle: 'Дата',
    time: '06:00',
    data: '10.03.22',
  },
  {
    id: 2,
    title: 'Конец периода',
    timeTitle: 'Время',
    dataTitle: 'Дата',
    time: '06:00',
    data: '26.07.22',
  },
];

export const selectionsDate = {
  month: [
    'Январь',
    'Февраль',
    'Март',
    'Апрель',
    'Май',
    'Июнь',
    'Июль',
    'Август',
    'Сентябрь',
    'Октябрь',
    'Ноябрь',
    'Декабрь',
  ],
  day: [
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    '11',
    '12',
    '13',
    '14',
    '15',
    '16',
    '17',
    '18',
    '19',
    '20',
    '21',
    '22',
    '22',
    '23',
    '24',
    '25',
    '26',
    '27',
    '28',
    '29',
    '30',
    '31',
  ],
  year: [
    '2023',
    '2024',
    '2025',
    '2026',
    '2028',
    '2029',
    '2030',
    '2031',
    '2032',
    '2033',
    '2034',
    '2035',
    '2036',
    '2037',
    '2038',
    '2039',
    '2040',
    '2041',
    '2042',
    '2043',
    '2044',
    '2045',
    '2046',
    '2047',
    '2048',
    '2049',
    '2050',
    '2051',
    '2052',
    '2053',
    '2054',
    '2055',
    '2056',
    '2057',
    '2058',
    '2059',
    '2060',
  ],
};

export const timeDate = {
  hour: [
    '1:00',
    '2:00',
    '3:00',
    '4:00',
    '5:00',
    '6:00',
    '7:00',
    '8:00',
    '9:00',
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
    '19:00',
    '20:00',
    '21:00',
    '22:00',
    '23:00',
    '24:00',
  ],
};

export const settingsProfilePageValuesNetwork = {
  whatsappLink:'',
  telegramLink:'',
  viberLink:'https://www.viber.c',

};




export const settingsProfilePageValuesPersonalInfo = {
  name: '',
  surname: 'Прушак',
  phone: '+375292222273',
  email: 'ogmprushak@mail.ru',
  country: 'Беларусь',
  town: 'Минск',
};



export const settingsProfilePageValuesPassport = {
  passportNumber: '',
  issuedBy: '',
  issueDate: '',
  divisionCode: '',
};

export const settingsProfilePageValusRecomendation = {
  recommendedId: '',
  recommendedId2: '',
};

export const settingsProfilePageValuesSport = {
  team: '',
  club: '',
};
export const settingsProfilePageValuesOthers = {
  other1: '',
  other2: '',
  data: '',
  number: '',
};

export const settingsProfilePageTitlesNetwork = [
  'WhatsUp',
  'Telegram',
  'Viber'

];

export const settingsProfilePageTitlesPersonalInfo = [
  'Имя',
  'Фамилия',
  'Телефон (логин)',
  'Почта электронная',
  'Страна',
  'Город',
];
export const settingsProfilePageTitlesPassport = ['Серия и номер', 'Кем выдан', 'Дата выдачи', 'Код подразделения'];

export const settingsProfilePageTitlesSport = ['Спортивная команда', 'Спортивный клуб'];

export const settingsProfilePageTitleOthers = [
  'Что-то другое',
  'Что-то другое',
  'Дата регистрации',
  'Номер личного кабинета',
];
export const settingsProfilePagePlaceholderPassport = ['XX XX XXXXXX', 'Подразделение...', '00.00.0000', 'XXX-XXX'];
export const settingsProfilePagePlaceholdersPersonalInfo = [
  'Введите имя…',
  'Введите фамилию…',
  'Введите телефон…',
  'Введите адрес электр…',
  'Страна проживания',
  'Город проживания',
];
export const settingsProfilePagePlaceholderOthers = ['XX XX XXXXXX', 'OOOOOOO...', '04.06.2021', 'ID 87548475'];

export const settingsProfilePagePlaceholderNetwork = ['Ссылка', 'Ссылка', 'Ссылка'];
