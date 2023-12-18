import { addLoader, updateLoader } from '@/actions/loaders';
import { selectLoadersByName } from '@/selectors/loaders';
import StatusCode from '@/types/Errors';
import { LoaderState } from '@/types/Loaders/LoaderState';
import { refresh } from '../../api/auth';

// eslint-disable-next-line import/no-mutable-exports
export let createRequest = ({
    loader,
    onSuccess,
    onFail,
    type,
    shouldUpdateLoader = true,
}) => async (arg, thunkAPI) => {
        try {
            const { state: loaderState } = selectLoadersByName(type)(thunkAPI.getState()) || {};
            const isChangeLoaderState = loaderState === LoaderState.FULFILLED && shouldUpdateLoader;

            if (!loaderState || isChangeLoaderState) {
                thunkAPI.dispatch(addLoader(type));
            }

            const result = await loader(arg, thunkAPI);

            if (onSuccess) {
                await thunkAPI.dispatch(onSuccess(result));
            }

            return Promise.resolve(thunkAPI.fulfillWithValue(result))
                .then(thunkAPI.dispatch(updateLoader(type, LoaderState.FULFILLED)));
        } catch (err) {
            const typedError = err;
            const isAuthorizeError = typedError.statusCode === StatusCode.UNAUTHORIZED;
   

            if (isAuthorizeError) {
                try {
                    await refresh();
                } catch (error) {

                }

          
       
                try {
                    const result = await loader(arg, thunkAPI);
                    thunkAPI.dispatch(updateLoader(type, LoaderState.FULFILLED));
                   
          
                    return thunkAPI.fulfillWithValue(result);
                } catch (e) {
                    if (onFail) {
                        console.log('4qrararrar')
             
                   
                        thunkAPI.dispatch(onFail(typedError));
                    }

                   

                    return thunkAPI.rejectWithValue(e);
                }
            }

            if (onFail) {
      
                thunkAPI.dispatch(onFail(err));
            }

            return Promise.reject(thunkAPI.rejectWithValue(err)).then(thunkAPI.dispatch(updateLoader(type, LoaderState.REJECT)));
        }
    };