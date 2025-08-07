import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/search';
import { createRequest } from '@/helpers/api/createRequest';

export const SEARCH = 'subscription/addSubscription';

export const search = createAsyncThunk(
  SEARCH,
  createRequest({
    type: SEARCH,
    loader: data => authApi.search(data),
  }),
);
