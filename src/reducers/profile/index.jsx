import { createReducer } from '@reduxjs/toolkit';
import { clearProfile,getProfile, profileAuthCode } from '../../actions/profile';



export const profile = createReducer({}, (builder) => {
  builder.addCase(getProfile.fulfilled, (state, { payload }) => ({
    ...state,
    profile: payload,
  }));
  builder.addCase(clearProfile, () => ({
    profile: {},
  }));
  builder.addCase(profileAuthCode.fulfilled, (state, { payload }) => ({
    ...state,
    profile: payload,
  }));
});
