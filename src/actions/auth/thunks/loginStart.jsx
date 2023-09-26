import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const LOGIN_START = 'auth/loginStart';

export const loginStart = createAsyncThunk(
    LOGIN_START,
    createRequest({
        type: LOGIN_START,
        loader: (data) => authApi.loginStart(data),
    }),
);