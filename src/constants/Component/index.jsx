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
  ]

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
  { id: 1, title: 'Рассылка' },
  { id: 2, title: 'Выписки' },
];



  export const regexPhone =
      /^((8|\+374|\+994|\+995|\+375|\+7|\+380|\+38|\+996|\+998|\+993)[\- ]?)?\(?\d{3,5}\)?[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}(([\- ]?\d{1})?[\- ]?\d{1})?$/;