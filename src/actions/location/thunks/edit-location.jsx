import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/location';
import { createRequest } from '../../../helpers/api/createRequest';

export const EDIT_LOCATION = 'location/editLocation';

export const editLocation = createAsyncThunk(
  EDIT_LOCATION,
  createRequest({
    type: EDIT_LOCATION,
    loader: data => authApi.editLocation(data),
  }),
);
