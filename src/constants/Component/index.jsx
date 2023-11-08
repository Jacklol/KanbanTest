import { px } from "../Px";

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

  export const  verifyFaceId = [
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



  export const regexPhone =
      /^((8|\+374|\+994|\+995|\+375|\+7|\+380|\+38|\+996|\+998|\+993)[\- ]?)?\(?\d{3,5}\)?[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}(([\- ]?\d{1})?[\- ]?\d{1})?$/;