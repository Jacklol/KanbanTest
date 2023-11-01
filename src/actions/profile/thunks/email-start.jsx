import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/profile';

export const EMAIL_START = 'profile/emailStart';

export const emailStart = createAsyncThunk(
    EMAIL_START,
    createRequest({
        type: EMAIL_START,
        loader: (data) => authApi.emailStart(data),
    }),
);