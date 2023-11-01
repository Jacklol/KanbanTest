import { createReducer } from '@reduxjs/toolkit';
import { logout, getProfile } from '../../actions/profile';

export const profile = createReducer({}, (builder) => {
  builder.addCase(getProfile.fulfilled, (state, { payload }) => ({
    ...state,
    profile: payload,
  }));
  builder.addCase(logout.fulfilled, (state, { payload }) => ({
    ...state,
    profile: {},
  }));
});
