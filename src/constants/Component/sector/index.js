import { px } from '../../Px';

export const iconSectors = [
  {
    id: 0,
    type: 'FREEZONE',
    viewBox: '0 0 41 41.519',
    width: px(41),
    height: px(41.519),
  },
  {
    id: 1,
    type: 'SECTOR',
    viewBox: '0 0 30.305 28.63',
    width: px(30.305),
    height: px(28.63),
  },
  {
    id: 2,
    type: 'BUILDING',
    viewBox: '0 0 34.013 26.71',
    width: px(34.013),
    height: px(26.71),
  },
  {
    id: 3,
    type: 'LOGHOUSE',
    viewBox: '0 0 26.596 29.892',
    width: px(26.596),
    height: px(29.892),
  },
];

export const sortValues = [
  {
    id: 0,
    title: 'По умолчанию',
    value: 'default',
  },
  {
    id: 1,
    title: 'Последовательно',
    value: 'dateStart',
  },
  {
    id: 2,
    title: 'По группам ( А - Z )',
    value: 'dateEnd',
  },
  {
    id: 3,
    title: 'По цене',
    value: 'sequentially',
  },
  {
    id: 4,
    title: 'Сначала Скидки',
    value: 'new',
  },
  {
    id: 5,
    title: 'Сначала Акции',
    value: 'blocked',
  },
];
