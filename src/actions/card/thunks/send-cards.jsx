import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/card';
import { createRequest } from '../../../helpers/api/createRequest';

export const SEND_CARDS = 'card/sendCards';

export const sendCards = createAsyncThunk(
  SEND_CARDS,
  createRequest({
    type: SEND_CARDS,
    loader: data => authApi.sendCards(data),
  }),
);
