import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/subscription';

export const DELETE_SUBSCRIPTIONS = 'subscription/deleteSubscription';


export const deleteSubscription = createAsyncThunk(
  DELETE_SUBSCRIPTIONS,
    createRequest({
        type: DELETE_SUBSCRIPTIONS,
        loader: (data) => authApi.deleteSubscription(data),
    }),
);