import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const AUTH_CODE_DELETE = 'auth/authCodeDelete';

export const authCodeDelete = createAsyncThunk(
  AUTH_CODE_DELETE,
  createRequest({
    type: AUTH_CODE_DELETE,
    loader: (data) => authApi.authCodeDelete(data),
  }),
);
