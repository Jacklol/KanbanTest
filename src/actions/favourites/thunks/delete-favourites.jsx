import * as favouritesApi from '@/api/favourites';
import { createRequest } from '@/helpers/api/createRequest';
import { createAsyncThunk } from '@reduxjs/toolkit';


export const DELETE_FAVOURITES = 'favourites/deleteFavourites';

export const deleteFavourites = createAsyncThunk(
  DELETE_FAVOURITES,
  createRequest({
    type: DELETE_FAVOURITES,
    loader: (data) => favouritesApi.deleteFavourites(data),
  }),
);
