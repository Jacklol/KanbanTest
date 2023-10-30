import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const PROFILE = 'auth/profile';

export const profile = createAsyncThunk(
    PROFILE,
    createRequest({
        type: PROFILE,
        loader: (data) => authApi.profile(data),
    }),
);