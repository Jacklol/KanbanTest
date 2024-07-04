import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/location';
import { createRequest } from '../../../helpers/api/createRequest';

export const SET_OBJECT_RESERVATIONS_PREVIEW = 'booking/setObjectReservationsPreview';

export const setObjectReservationsPreview = createAsyncThunk(
  SET_OBJECT_RESERVATIONS_PREVIEW,
  createRequest({
    type: SET_OBJECT_RESERVATIONS_PREVIEW,
    loader: data => authApi.setObjectReservationsPreview(data),
  }),
);
