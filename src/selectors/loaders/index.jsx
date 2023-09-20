import { createSelector } from '@reduxjs/toolkit';

export const selectRoot = ({ loaders }) => loaders;

export const selectLoaders = createSelector(selectRoot, (loaders) => Object.values(loaders));

export const selectLoadersByName = (nameLoader) =>
  createSelector(selectLoaders, (loaders) => loaders.find(({ name }) => name === nameLoader));
