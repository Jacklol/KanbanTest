import { createReducer } from '@reduxjs/toolkit';
import { getNotification } from '../../actions/notification/thunks/get-notification';
import { getFormatDate } from '../../constants/Function';


export const notification = createReducer({}, (builder) => {
  builder.addCase(getNotification.fulfilled, (state, { payload }) => ({
    ...state,
    notification: payload?.data?.all,
    events: payload?.data?.events,
    eventName: Array.from(new Set (payload?.data?.events?.map(item => item?.eventName))),
    eventDate: Array.from(new Set (payload?.data?.all?.map(item => getFormatDate(item?.createdAt, true))))
  }));
});
