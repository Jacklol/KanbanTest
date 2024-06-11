import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/location';
import { createRequest } from '../../../helpers/api/createRequest';

export const CREATE_CUSTOM_RATES = 'location/createCustomRates';

export const createCustomRates = createAsyncThunk(
  CREATE_CUSTOM_RATES,
  createRequest({
    type: CREATE_CUSTOM_RATES,
    loader: data => authApi.createCustomRates(data),
  }),
);
