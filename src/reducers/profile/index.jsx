import { createReducer } from '@reduxjs/toolkit';
import { clearProfile,getProfile } from '../../actions/profile';



export const profile = createReducer({}, (builder) => {
  builder.addCase(getProfile.fulfilled, (state, { payload }) => ({
    ...state,
    profile: payload,
  }));
  builder.addCase(clearProfile, () => ({
    profile: {},
  }));
});
