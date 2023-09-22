import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const LOGIN = 'auth/login';

export const login = createAsyncThunk(
    LOGIN,
    createRequest({
        type: LOGIN,
        loader: (data) => authApi.login(data),
    }),
);