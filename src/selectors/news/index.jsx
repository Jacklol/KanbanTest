import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ news }) => news;
export const newsSelector = createSelector(selectRoot, news => news?.news);
