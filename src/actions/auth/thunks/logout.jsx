import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const LOGOUT = 'auth/logout';

export const logout = createAsyncThunk(
    LOGOUT,
    createRequest({
        type: LOGOUT,
        loader: (data) => authApi.logout(data),
    }),
);