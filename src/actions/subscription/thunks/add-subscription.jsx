import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/subscription';
import { createRequest } from '@/helpers/api/createRequest';

export const ADD_SUBSCRIPTIONS = 'subscription/addSubscription';


export const addSubscription = createAsyncThunk(
  ADD_SUBSCRIPTIONS,
    createRequest({
        type: ADD_SUBSCRIPTIONS,
        loader: (data) => authApi.addSubscription(data),
    }),
);