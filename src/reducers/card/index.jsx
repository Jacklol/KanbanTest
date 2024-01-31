import { createReducer } from '@reduxjs/toolkit';

import { getCard, getCards } from '../../actions/card';

export const card = createReducer({}, builder => {
  builder.addCase(getCard.fulfilled, (state, { payload }) => ({
    ...state,
    card: payload?.data,
  }));
  builder.addCase(getCards.fulfilled, (state, { payload }) => ({
    ...state,
    cards: payload?.data,
  }));
});
