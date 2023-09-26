import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const LOGIN_END = 'auth/loginEnd';

export const loginEnd = createAsyncThunk(
    LOGIN_END,
    createRequest({
        type: LOGIN_END,
        loader: (data) => authApi.loginEnd(data),
    }),
);