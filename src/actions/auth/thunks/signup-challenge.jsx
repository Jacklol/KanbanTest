import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/auth';
import { createRequest } from '@/helpers/api/createRequest';

export const SIGNUP_CHALLENGE = 'auth/signupChallenge';

export const signupChallenge = createAsyncThunk(
    SIGNUP_CHALLENGE,
    createRequest({
        type: SIGNUP_CHALLENGE,
        loader: (data) => authApi.signupChallenge(data),
    }),
);