export const alphabet = {
  letters: [
    '-',
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z',
  ],
};

const month = [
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
];

export const test = ['Л', 'П'];
export const sectorData = {
  sectorSide: ['-', 'Л', 'П'],
};
export const interestData = {
  interest: Array.from({ length: 101 }, (_, index) => `${index}%`),
};

export const priceData = {
  freeFirstNumber: Array.from({ length: 101 }, (_, index) => `${index}`),
  freeSecondNumber: Array.from({ length: 20 }, (_, index) => (index * 50).toString()),
  freeThirdNumber: Array.from({ length: 301 }, (_, index) => (index * 1000).toString()),
};

export const priceModal = [
  {
    id: 5,
    title: 'Начало периода',
    data: [{ id: 1, subTitle: 'Время' }],
  },
  {
    id: 6,
    title: 'Конец периода',
    data: [{ id: 3, subTitle: 'Время' }],
  },
];

export const period = {
  period: [
    '30 минут',
    '1 час',
    '2 часа',
    '3 часа',
    '4 часа',
    '5 часов',
    '6 часов',
    '7 часов',
    '8 часов',
    '9 часов',
    '10 часов',
    '11 часов',
    '12 часов',
    '13 часов',
    '14 часов',
    '15 часов',
    '16 часов',
    '17 часов',
    '18 часов',
    '19 часов',
    '20 часов',
    '21 час',
    '22 часа',
    '23 часа',
    '24 часа',
  ],
};

export const hoursNumber = {
  hoursNumber: Array.from({ length: 73 }, (_, index) => index.toString()),
};

export const noLimitData = {
  noLimit: Array.from({ length: 100 }, (_, index) => `${index + 1}%`),
};

export const weekendExtraChargeData = {
  weekendExtraCharge: Array.from({ length: 100 }, (_, index) => `${index + 1}%`),
};
export const assistantData = {
  assistant: Array.from({ length: 100 }, (_, index) => (index === 0 ? '-' : index.toString())),
};
export const assistantDataWithZero = {
  assistant: Array.from({ length: 73 }, (_, index) => index.toString()),
};

export const arrayTest = {
  month,
  day: Array.from({ length: 31 }, (_, index) => (index + 1).toString()),
  year: Array.from({ length: 38 }, (_, index) => (2024 + index).toString()),
};

export const periodEndData = {
  periodEnd: Array.from({ length: 24 }, (_, index) => {
    const hour = (index + 1).toString().padStart(2, '0');
    return `${hour}:00`;
  }),
};

export const periodData = {
  month,
  day: Array.from({ length: 31 }, (_, index) => (index + 1).toString()),
  year: Array.from({ length: 38 }, (_, index) => (2023 + index).toString()),
};
