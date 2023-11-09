import { addLoader, updateLoader } from '@/actions/loaders';
import { getApiPath } from '@/helpers/api/request';
import { getSessionFromStorage, removeSessionFromStorage, setSessionToStorageWithNewRefreshToken } from '@/helpers/auth/session';
import { selectLoadersByName } from '@/selectors/loaders';
import  StatusCode  from '@/types/Errors';
import  {LoaderState}  from '@/types/Loaders/LoaderState';
import axios from 'axios';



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
            const {
                accessToken,
                refreshToken: token,
            } = getSessionFromStorage() || {};

            if (isAuthorizeError) {
                try {
                    const result = await loader(arg, thunkAPI);
                    thunkAPI.dispatch(updateLoader(type, LoaderState.FULFILLED));
                    return thunkAPI.fulfillWithValue(result);
                } catch (e) {
                    if (onFail) {
       
                        thunkAPI.dispatch(onFail(typedError));
                    }

                    if (accessToken && token) {
                        const headers = {};
                        if (typeof window !== 'undefined') {
                            const mindboxDeviceUUID = localStorage.getItem('mindboxDeviceUUID');
                            if (mindboxDeviceUUID) {
                                headers['device-uuid'] = mindboxDeviceUUID;
                            }
                        }

                        axios.post(`${getApiPath()}/api/auth/refresh`, {
                            refreshToken: token,
                        }, {
                            headers,
                        })
                            .then(response => {
                                setSessionToStorageWithNewRefreshToken(response.data);
                                document.location.reload();
                                document.cookie = `accessToken =${response.data?.accessToken}; path=/;`;
                            })
                            .catch(error => {                             
                                removeSessionFromStorage();
                                document.location.reload();
                            });
                    }

                    return thunkAPI.rejectWithValue(e);
                }
            }

            if (onFail) {
                console.log('onFail2')
                thunkAPI.dispatch(onFail(err));
            }

            return Promise.reject(thunkAPI.rejectWithValue(err)).then(thunkAPI.dispatch(updateLoader(type, LoaderState.REJECT)));
        }
    };