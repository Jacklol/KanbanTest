import { createAction } from '@reduxjs/toolkit';

export const CLEAR_AUTH = 'auth/clearAuth';

export const clearAuth = createAction(
    CLEAR_AUTH,
    () => ({  }),
);
