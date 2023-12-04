import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/history';

export const GET_HISTORY = 'history/getHistory';

export const getHistory = createAsyncThunk(
    GET_HISTORY,
    createRequest({
        type: GET_HISTORY,
        loader: (data) => authApi.getHistory(data),
    }),
);