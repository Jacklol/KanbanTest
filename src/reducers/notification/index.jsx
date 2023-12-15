import { createReducer } from '@reduxjs/toolkit';
import { getNotification } from '../../actions/notification/thunks/get-notification';

export const notification = createReducer({}, (builder) => {
  builder.addCase(getNotification.fulfilled, (state, { payload }) => ({
    ...state,
    notification: payload?.data?.all,
    events: payload?.data?.events,
    eventName: payload?.data?.events?.map((item, index) => ({
      id: index+1,
      name: item.eventName,
    })),
    offers: payload?.data?.all?.filter((item)=> item?.notificationType !== 'DEFAULT') || [],
    
  }));
});
