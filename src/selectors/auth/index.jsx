
import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ auth }) => auth;


export const authSelector = createSelector(selectRoot, (auth) => auth?.auth)
