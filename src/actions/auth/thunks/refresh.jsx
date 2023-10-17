import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const REFRESH= 'auth/refresh';

export const refresh = createAsyncThunk(
    REFRESH,
    createRequest({
        type: REFRESH,
        loader: (data) => authApi.refresh(data),
    }),
);