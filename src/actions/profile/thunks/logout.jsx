import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/profile';

export const LOGOUT = 'profile/logout';

export const logout = createAsyncThunk(
    LOGOUT,
    createRequest({
        type: LOGOUT,
        loader: (data) => authApi.logout(data),
    }),
);