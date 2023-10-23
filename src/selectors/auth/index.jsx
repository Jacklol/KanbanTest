
import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ auth }) => auth;

export const profileSelector = createSelector(selectRoot, (auth) => auth.profile);

export const pinSelector = createSelector(selectRoot, (auth) => auth.pin);

