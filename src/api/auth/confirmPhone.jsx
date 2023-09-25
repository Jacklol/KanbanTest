import { request } from '@/helpers/api/request';
import { setSessionToStorage } from '@/helpers/auth/session';

export const confirmPhone = async ({
    phoneNumber,
    code,
    fingerprint = 'web',
    isCart,
}) => {
    const { data } = await request({
        url: 'web/auth/phone/confirm',
        method: 'POST',
        data: {
            phoneNumber,
            code,
            fingerprint,
        },
    });

    setSessionToStorage(data);
    document.cookie = `accessToken=${data.accessToken}; path=/;`;
    document.cookie = `refreshToken=${data.refreshToken}; path=/;`;

    return isCart;
};
