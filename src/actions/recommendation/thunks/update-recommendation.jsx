import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/recommendation';
import { createRequest } from '@/helpers/api/createRequest';

export const UPDATE_RECOMMENDATION = 'recommendation/updateRecommendation';

export const updateRecommendation = createAsyncThunk(
  UPDATE_RECOMMENDATION,
    createRequest({
        type: UPDATE_RECOMMENDATION,
        loader: (data) => authApi.updateRecommendation(data),
    }),
);
