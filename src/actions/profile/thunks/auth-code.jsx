import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/profile';

export const AUTH_CODE = 'profile/authCode';

export const authCode = createAsyncThunk(
    AUTH_CODE,
    createRequest({
        type: AUTH_CODE,
        loader: (data) => authApi.authCode(data),
    }),
);