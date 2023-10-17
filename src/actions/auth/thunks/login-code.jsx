import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const LOGIN_CODE = 'auth/loginCode';

export const loginCode = createAsyncThunk(
    LOGIN_CODE,
    createRequest({
        type: LOGIN_CODE,
        loader: (data) => authApi.loginCode(data),
    }),
);