import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/finance';

export const GET_FINANCE = 'finance/getFinance';

export const getFinance = createAsyncThunk(
    GET_FINANCE,
    createRequest({
        type: GET_FINANCE,
        loader: (data) => authApi.getFinance(data),
    }),
);