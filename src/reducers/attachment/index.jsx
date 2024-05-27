import { createReducer } from '@reduxjs/toolkit';

import { getAttachment } from '../../actions/attachment';
import { locationEvent } from '../../actions/event';

export const attachments = createReducer({}, builder => {
  builder.addCase(getAttachment.fulfilled, (state, { payload }) => ({
    ...state,
    attachment: payload?.data,
  }));
});

export const attachment = createReducer({}, builder => {
  builder.addCase(locationEvent.fulfilled, (state, { payload }) => ({
    ...state,
    cards: payload?.data?.data,
  }));
});
