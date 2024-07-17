import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/booking';
import { createRequest } from '../../../helpers/api/createRequest';

export const GET_RESERVATION_ID = 'booking/getReservationId';

export const getReservationId = createAsyncThunk(
  GET_RESERVATION_ID,
  createRequest({
    type: GET_RESERVATION_ID,
    loader: data => authApi.getReservationId(data),
  }),
);
