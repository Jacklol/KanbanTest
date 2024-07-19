import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/booking';
import { createRequest } from '../../../helpers/api/createRequest';

export const SET_OBJECT_RESERVATION = 'booking/setObjectReservation';

export const setObjectReservation = createAsyncThunk(
  SET_OBJECT_RESERVATION,
  createRequest({
    type: SET_OBJECT_RESERVATION,
    loader: data => authApi.setObjectReservation(data),
  }),
);
