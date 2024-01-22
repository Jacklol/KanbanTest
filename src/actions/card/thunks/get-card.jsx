import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/card';
import { createRequest } from '../../../helpers/api/createRequest';

export const GET_CARD = 'card/getCard';

export const getCard = createAsyncThunk(
  GET_CARD,
  createRequest({
    type: GET_CARD,
    loader: data => authApi.getCard(data),
  }),
);
