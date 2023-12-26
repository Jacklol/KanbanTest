import { createReducer } from '@reduxjs/toolkit';

import { getAttachment } from '../../actions/attachment';

export const attachment = createReducer({}, builder => {
  builder.addCase(getAttachment.fulfilled, (state, { payload }) => ({
    ...state,
    attachment: payload?.data,
  }));
});
