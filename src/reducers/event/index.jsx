import { createReducer } from '@reduxjs/toolkit';
import { locationEvent } from '../../actions/event';



export const event = createReducer({}, (builder) => {
  builder.addCase(locationEvent.fulfilled, (state, { payload }) => ({
    ...state,
    cards: payload?.data?.data,
  }));
});
