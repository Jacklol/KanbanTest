import { getIsBookingAvailable } from '@api/booking/is-available';
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/event';
import { createRequest } from '../../../helpers/api/createRequest';

export const GET_EVENT = 'event/getEvent';

export const getEvent = createAsyncThunk(
  GET_EVENT,
  createRequest({
    type: GET_EVENT,
    loader: async data => {
      const event = await authApi.getEvent(data);
      const availableData = await getIsBookingAvailable(data);
      event.data.available = availableData?.data?.data?.available || false;
      return event;
    },
  }),
);
