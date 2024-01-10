import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/allowance';
import { createRequest } from '../../../helpers/api/createRequest';

export const UPDATE_ALLOWANCE = 'allowance/updateAllowance';

export const updateAllowance = createAsyncThunk(
  UPDATE_ALLOWANCE,
  createRequest({
    type: UPDATE_ALLOWANCE,
    loader: data => authApi.updateAllowance(data),
  }),
);
