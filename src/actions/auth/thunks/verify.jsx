import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/auth';
import { createRequest } from '../../../helpers/api/createRequest';

export const VERIFY = 'auth/verify';

export const verify = createAsyncThunk(
    VERIFY,
    createRequest({
        type: VERIFY,
        loader: (data) => authApi.verify(data),
    }),
);
