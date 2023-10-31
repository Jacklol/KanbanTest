import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/profile';

export const EMAIL_END = 'profile/emailEnd';

export const emailEnd = createAsyncThunk(
    EMAIL_END,
    createRequest({
        type: EMAIL_END,
        loader: (data) => authApi.emailEnd(data),
    }),
);