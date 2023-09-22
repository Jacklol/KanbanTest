import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';

export const SEND_PHONE = 'auth/sendPhone';

export const sendPhone = createAsyncThunk(
    SEND_PHONE,
    createRequest({
        type: SEND_PHONE,
        loader: (data) => authApi.sendPhone(data),
    }),
);
