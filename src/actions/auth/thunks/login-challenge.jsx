import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/auth';
import { createRequest } from '@/helpers/api/createRequest';

export const LOGIN_CHALLENGE = 'auth/loginChallenge';

export const loginChallenge = createAsyncThunk(
    LOGIN_CHALLENGE,
    createRequest({
        type: LOGIN_CHALLENGE,
        loader: (data) => authApi.loginChallenge(data),
    }),
);