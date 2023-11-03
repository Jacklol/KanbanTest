import { createReducer } from '@reduxjs/toolkit';
import {  getProfile } from '../../actions/profile';

export const profile = createReducer({}, (builder) => {
  builder.addCase(getProfile.fulfilled, (state, { payload }) => ({
    ...state,
    profile: payload,
  }));

});
