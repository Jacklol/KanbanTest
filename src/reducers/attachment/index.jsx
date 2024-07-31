import { createReducer } from '@reduxjs/toolkit';

import { getAttachment } from '../../actions/attachment';
import { getAllEvents } from '../../actions/event';

export const attachments = createReducer({}, builder => {
  builder.addCase(getAttachment.fulfilled, (state, { payload }) => ({
    ...state,
    attachment: payload?.data,
  }));
});

export const attachment = createReducer({}, builder => {
  builder.addCase(getAllEvents.fulfilled, (state, { payload }) => ({
    ...state,
    cards: payload?.data?.data,
  }));
});
