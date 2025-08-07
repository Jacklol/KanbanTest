import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/recommendation';
import { createRequest } from '@/helpers/api/createRequest';

export const ADD_RECOMMENDATION= 'recommendation/addRecommendation';

export const addRecommendation = createAsyncThunk(
    ADD_RECOMMENDATION,
    createRequest({
        type: ADD_RECOMMENDATION,
        loader: (data) => authApi.addRecommendation(data),
    }),
);