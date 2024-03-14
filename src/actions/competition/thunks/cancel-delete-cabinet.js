/* eslint-disable import/no-unresolved */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/competition';
import { createRequest } from '@/helpers/api/createRequest';

export const CANCEL_DELETE_CABINET = 'competition/cancelDeleteCabinet';

export const cancelDeleteCabinet = createAsyncThunk(
  CANCEL_DELETE_CABINET,
  createRequest({
    type: CANCEL_DELETE_CABINET,
    loader: data => authApi.cancelDeleteCabinet(data),
  }),
);
