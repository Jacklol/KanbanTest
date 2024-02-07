// TODO: implement sort by prices

export const sortOptions = [
  {
    id: 1,
    title: 'По умолчанию',
    cb: (a, b) => b.id - a.id,
  },
  {
    id: 2,
    title: 'Последовательно',
    cb: (a, b) => a.id - b.id,
  },
  {
    id: 3,
    title: 'По группам ( А - Z )',
    cb: (a, b) => a.sectionGroupId - b.sectionGroupId,
  },
  {
    id: 4,
    title: 'По цене',
    cb: (a, b) => b.id - a.id,
  },
  {
    id: 5,
    title: 'Сначала Скидки',
    cb: (a, b) => b.id - a.id,
  },
  {
    id: 6,
    title: 'Сначала Акции',
    value: 'blocked',
    cb: (a, b) => b.id - a.id,
  },
];
