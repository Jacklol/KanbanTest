import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/booking';
import { createRequest } from '../../../helpers/api/createRequest';

export const SET_SPORT = 'booking/setSport';

export const setSport = createAsyncThunk(
  SET_SPORT,
  createRequest({
    type: SET_SPORT,
    loader: data => authApi.setSport(data),
  }),
);
