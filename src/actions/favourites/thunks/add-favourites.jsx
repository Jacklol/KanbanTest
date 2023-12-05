import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as favouritesApi from '@/api/favourites';

export const ADD_FAVOURITES = 'favourites/addFavourites';

export const addFavourites = createAsyncThunk(
    ADD_FAVOURITES,
    createRequest({
        type: ADD_FAVOURITES,
        loader: (data) => favouritesApi.addFavourites(data),
    }),
);