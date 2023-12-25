import { createReducer } from '@reduxjs/toolkit';
import { getEvent } from '../../actions/event';
import { locationEvent } from '../../actions/event';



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

export const eventObject = createReducer({}, (builder) => {
  builder.addCase(getEvent.fulfilled, (state, { payload }) => ({
    ...state,
    object: payload?.data,
  }));
});
