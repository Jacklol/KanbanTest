import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const LOGIN_BIOMETRIC = 'auth/loginBiometric';

export const loginBiometric = createAsyncThunk(
    LOGIN_BIOMETRIC,
    createRequest({
        type: LOGIN_BIOMETRIC,
        loader: (data) => authApi.loginBiometric(data),
    }),
);