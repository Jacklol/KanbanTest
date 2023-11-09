import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/appeal';
import { createRequest } from '../../../helpers/api/createRequest';

export const ADD_APPEAL = 'appeal/addAppeal';

export const addAppeal = createAsyncThunk(
    ADD_APPEAL,
    createRequest({
        type: ADD_APPEAL,
        loader: (data) => authApi.addAppeal(data),
    }),
);
