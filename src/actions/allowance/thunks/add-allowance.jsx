import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/allowance';
import { createRequest } from '../../../helpers/api/createRequest';

export const ADD_ALLOWANCE = 'allowance/addAllowance';

export const addAllowance = createAsyncThunk(
  ADD_ALLOWANCE,
  createRequest({
    type: ADD_ALLOWANCE,
    loader: data => authApi.addAllowance(data),
  }),
);
