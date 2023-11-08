import { createAction } from '@reduxjs/toolkit';

export const CLEAR_PROFILE = 'auth/clearProfile';

export const clearProfile = createAction(
    CLEAR_PROFILE,
    () => ({  }),
);
