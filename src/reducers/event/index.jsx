import { createReducer } from '@reduxjs/toolkit';
import { locationEvent, getEvent } from '../../actions/event';



export const event = createReducer({}, (builder) => {
  builder.addCase(locationEvent.fulfilled, (state, { payload }) => ({
    ...state,
    cards: payload?.data?.data,
  }));
  builder.addCase(getEvent.fulfilled, (state, { payload }) => ({
    ...state,
    event: payload?.data,
  }));
});
