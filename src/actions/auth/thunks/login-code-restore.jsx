import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const LOGIN_CODE_RESTORE = 'auth/loginCodeRestore';

export const loginCodeRestore = createAsyncThunk(
    LOGIN_CODE_RESTORE,
    createRequest({
        type: LOGIN_CODE_RESTORE,
        loader: (data) => authApi.loginCodeRestore(data),
    }),
);