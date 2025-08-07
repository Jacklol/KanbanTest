import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/subscription';
import { createRequest } from '@/helpers/api/createRequest';

export const GET_SINGLE_SUBSCRIPTIONS = 'subscription/getSingleSubscription';


export const getSingleSubscription = createAsyncThunk(
  GET_SINGLE_SUBSCRIPTIONS,
    createRequest({
        type: GET_SINGLE_SUBSCRIPTIONS,
        loader: (data) => authApi.getSingleSubscription(data),
    }),
);
