import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const SIGNUPCODEREFRESH = 'auth/signUpCodeRefresh';

export const signUpCodeRefresh = createAsyncThunk(
    SIGNUPCODEREFRESH,
    createRequest({
        type: SIGNUPCODEREFRESH,
        loader: (data) => authApi.signUpCodeRefresh(data),
    }),
);