import { createReducer } from '@reduxjs/toolkit';

import { search, searchCompetition } from '../../actions/search';

export const searchedValue = createReducer({}, builder => {
  builder.addCase(search.fulfilled, (state, { payload }) => ({
    ...state,
    valueSearch: payload?.data?.data,
  }));
  builder.addCase(searchCompetition.fulfilled, (state, { payload }) => ({
    ...state,
    valueSearchCompetition: payload?.data?.data,
  }));
});
