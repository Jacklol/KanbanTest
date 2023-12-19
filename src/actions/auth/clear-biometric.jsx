import { createAction } from '@reduxjs/toolkit';

export const CLEAR_BIOMETRIC = 'auth/clearBiometric';

export const clearBiometric = createAction(CLEAR_BIOMETRIC, () => ({}));
