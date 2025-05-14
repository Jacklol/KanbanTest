const FORMAT_TIME = 'HH:mm';

const SORT_TYPES = {
  DEFAULT: { label: 'По умолчанию', value: 'default' },
  PRICE: { label: 'По цене', value: 'price' },
  CONSISTENTLY: { label: 'Последовательно', value: 'consistently' },
  DISCOUNTS: { label: 'Сначала акции', value: 'discounts' },
};

const INITIAL_SHOW_BUTTON_SPORT_PAUSE_FOR_OWNER = {
  type: '',
  id: null,
  startDate: null,
  endDate: null,
  firstDay: false,
  lastDay: false,
  competitionId: null,
};

export { FORMAT_TIME, INITIAL_SHOW_BUTTON_SPORT_PAUSE_FOR_OWNER, SORT_TYPES };
