import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/departure';
import { createRequest } from '@/helpers/api/createRequest';

export const DELETE_DEPARTURE = 'departure/deleteDeparture';

export const deleteDeparture = createAsyncThunk(
  DELETE_DEPARTURE,
  createRequest({
    type: DELETE_DEPARTURE,
    loader: data => authApi.deleteDeparture(data),
  }),
);
