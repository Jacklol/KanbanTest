import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/booking';
import { createRequest } from '../../../helpers/api/createRequest';

export const SET_PAUSE = 'booking/setPause';

export const setPause = createAsyncThunk(
  SET_PAUSE,
  createRequest({
    type: SET_PAUSE,
    loader: data => authApi.setPause(data),
  }),
);
