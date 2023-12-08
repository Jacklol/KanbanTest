import { createReducer } from '@reduxjs/toolkit';
import { getNotification } from '../../actions/notification/thunks/get-notification';


export const notification = createReducer({}, (builder) => {
  builder.addCase(getNotification.fulfilled, (state, { payload }) => ({
    ...state,
    notification: payload?.data?.all,
    events: payload?.data?.events,
  }));
});
