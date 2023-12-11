import * as authApi from '@/api/appeal';
import { createRequest } from '@/helpers/api/createRequest';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { addModal } from '../../modal/addModal';

export const ADD_APPEAL = 'appeal/addObjectFeedback';

const onSuccess = () => async (dispatch) => {
    dispatch(
        addModal({
          id: 7,
          data: {
            title: 'Ваше обращение успешно отправлено.Ответ придет на почту в течении 24 часов',
         buttonLeftText: 'Ok',
            single: true,
        
          },
          path: 'user-profile'
        }),
      );
 
  };

export const addAppeal = createAsyncThunk(
    ADD_APPEAL,
  createRequest({
    type: ADD_APPEAL,
    loader: (data) => authApi.addAppeal(data),
    onSuccess,
  }),
);
