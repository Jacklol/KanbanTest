import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/location';
import { createRequest } from '../../../helpers/api/createRequest';

export const GET_OBJECT_RESERVATIONS = 'booking/getObjectReservations';

export const getObjectReservations = createAsyncThunk(
  GET_OBJECT_RESERVATIONS,
  createRequest({
    type: GET_OBJECT_RESERVATIONS,
    loader: data => authApi.getObjectReservations(data),
  }),
);
