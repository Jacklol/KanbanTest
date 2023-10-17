import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const SINGUP = 'auth/singnUp';

export const singnUp = createAsyncThunk(
    SINGUP,
    createRequest({
        type: SINGUP,
        loader: (data) => authApi.singnUp(data),
    }),
);