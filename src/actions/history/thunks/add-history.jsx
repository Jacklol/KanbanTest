import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/history';

export const ADD_HISTORY = 'history/addHistory';

export const addHistory = createAsyncThunk(
    ADD_HISTORY,
    createRequest({
        type: ADD_HISTORY,
        loader: (data) => authApi.addHistory(data),
    }),
);