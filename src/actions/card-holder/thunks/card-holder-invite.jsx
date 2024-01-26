import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/card-holder';
import { createRequest } from '../../../helpers/api/createRequest';

export const CARD_HOLDER_INVITE = 'card-holder/cardHolderInvite';

export const cardHolderInvite = createAsyncThunk(
  CARD_HOLDER_INVITE,
  createRequest({
    type: CARD_HOLDER_INVITE,
    loader: data => authApi.cardHolderInvite(data),
  }),
);
