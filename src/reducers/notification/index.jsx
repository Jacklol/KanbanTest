import { createReducer } from '@reduxjs/toolkit';
import { getNotification } from '../../actions/notification/thunks/get-notification';
import { getFormatDate } from '../../constants/Function';


export const notification = createReducer({}, (builder) => {
  builder.addCase(getNotification.fulfilled, (state, { payload }) => ({
    ...state,
    notification: payload?.data?.notifications?.all,
    events: payload?.data?.notifications?.events,
    eventName: Array.from(new Set (payload?.data?.notifications?.events?.map(item => item?.eventName))),
    eventDate: Array.from(new Set (payload?.data?.notifications?.all?.map(item => getFormatDate(item?.createdAt, true))))
  }));
});
