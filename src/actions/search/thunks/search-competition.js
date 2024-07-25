import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/search';
import { createRequest } from '@/helpers/api/createRequest';

export const SEARCH_COMPETITION = 'search/searchCompetition';

export const searchCompetition = createAsyncThunk(
  SEARCH_COMPETITION,
  createRequest({
    type: SEARCH_COMPETITION,
    loader: data => authApi.searchCompetition(data),
  }),
);
