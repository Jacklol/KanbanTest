import { createReducer } from '@reduxjs/toolkit';

import { findCard, getCards } from '../../actions/card';

export const card = createReducer({}, builder => {
  builder.addCase(findCard.fulfilled, (state, { payload }) => ({
    ...state,
    card: payload?.data,
  }));
  builder.addCase(getCards.fulfilled, (state, { payload }) => ({
    ...state,
    cards: payload?.data?.filter(item => !item?.deletedAt?.length),
    deletedCards: '',
    cardsSlider: payload?.data
      ?.filter(item => !item?.deletedAt?.length)
      ?.map(item => ({
        id: item?.id,
        percent: item?.cardDiscount,
        cardDate: `${item?.endMonth > 10 ? item?.endMonth : `0${item?.endMonth}`}/${item?.endDay}`,
        name: item?.name,
      })),
  }));
});
