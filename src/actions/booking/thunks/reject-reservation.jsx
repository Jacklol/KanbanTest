import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/booking';
import { createRequest } from '../../../helpers/api/createRequest';

export const REJECT_RESERVATION = 'booking/rejectReservation';

export const rejectReservation = createAsyncThunk(
  REJECT_RESERVATION,
  createRequest({
    type: REJECT_RESERVATION,
    loader: data => authApi.rejectReservation(data),
  }),
);
