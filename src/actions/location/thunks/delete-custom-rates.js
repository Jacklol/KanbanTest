import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/location';
import { createRequest } from '../../../helpers/api/createRequest';

export const DELETE_CUSTOM_RATES = 'location/deleteCustomRates';

export const deleteCustomRates = createAsyncThunk(
  DELETE_CUSTOM_RATES,
  createRequest({
    type: DELETE_CUSTOM_RATES,
    loader: data => authApi.deleteCustomRates(data),
  }),
);
