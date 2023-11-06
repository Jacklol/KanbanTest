import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@api/auth';

export const AUTH_REFRESH = 'auth/authRefresh';

export const authRefresh = createAsyncThunk(
  AUTH_REFRESH,
  createRequest({
    type: AUTH_REFRESH,
    loader: (data) => authApi.authRefresh(data),
  }),
);
