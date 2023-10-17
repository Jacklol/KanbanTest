import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const SINGUP_CHALLENGE = 'auth/signupChallenge';

export const signupChallenge = createAsyncThunk(
    SINGUP_CHALLENGE,
    createRequest({
        type: SINGUP_CHALLENGE,
        loader: (data) => authApi.signupChallenge(data),
    }),
);