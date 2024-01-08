import { createReducer } from '@reduxjs/toolkit';

import { getLocations } from '../../actions/location/thunks';

export const location = createReducer({}, builder => {
  builder.addCase(getLocations.fulfilled, (state, { payload }) => ({
    ...state,
    locations: payload?.data,
  }));
});
