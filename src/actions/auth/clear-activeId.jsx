import { createAction } from '@reduxjs/toolkit';

export const CLEAR_ACTIVEID = 'auth/clearActiveId';

export const clearActiveId = createAction(CLEAR_ACTIVEID, () => ({}));
