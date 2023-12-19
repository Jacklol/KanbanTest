import { createAction } from '@reduxjs/toolkit';

export const CLEAR_CODE = 'auth/clearCode';

export const clearCode = createAction(CLEAR_CODE, () => ({}));
