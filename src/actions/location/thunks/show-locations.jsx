import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/location';
import { createRequest } from '../../../helpers/api/createRequest';

export const SHOW_LOCATION = 'location/showLocation';

export const showLocations = createAsyncThunk(
  SHOW_LOCATION,
  createRequest({
    type: SHOW_LOCATION,
    loader: data => authApi.showLocations(data),
  }),
);
