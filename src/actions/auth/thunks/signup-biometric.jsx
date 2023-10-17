import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const SIGNUP_BIOMETRIC = 'auth/signupBiometric';

export const signupBiometric = createAsyncThunk(
    SIGNUP_BIOMETRIC,
    createRequest({
        type: SIGNUP_BIOMETRIC,
        loader: (data) => authApi.signupBiometric(data),
    }),
);