import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '../../../api/user';

export const GET_BIOMETRIC = 'user/getBiometric';

export const getBiometric = createAsyncThunk(
    GET_BIOMETRIC,
    createRequest({
        type: GET_BIOMETRIC,
        loader: (data) => authApi.getBiometric(data),
    }),
);