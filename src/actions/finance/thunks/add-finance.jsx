import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/finance';

export const ADD_FINANCE = 'finance/addFinance';

export const addFinance = createAsyncThunk(
    ADD_FINANCE,
    createRequest({
        type: ADD_FINANCE,
        loader: (data) => authApi.addFinance(data),
    }),
);