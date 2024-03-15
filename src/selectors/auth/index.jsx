import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ auth }) => auth;
export const authSelector = createSelector(selectRoot, auth => auth?.auth);
export const isCodeSelector = createSelector(selectRoot, auth => auth?.isCode);
export const isBiometricSelector = createSelector(selectRoot, auth => auth?.isBiometric);
export const authActiveIdSelector = createSelector(selectRoot, event => event?.eventActiveId);
export const authActiveType = createSelector(selectRoot, event => event?.eventActiveType);
