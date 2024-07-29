import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/booking';
import { createRequest } from '../../../helpers/api/createRequest';

export const GET_RESERVATIONS = 'booking/getReservation';

export const getReservation = createAsyncThunk(
  GET_RESERVATIONS,
  createRequest({
    type: GET_RESERVATIONS,
    loader: data => authApi.getReservation(data),
  }),
);
