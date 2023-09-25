import { request } from '@/helpers/api/request';

export const logout = async () => {
    await request({
        url: 'web/auth/logout',
        method: 'POST',
        data: {
            fingerprint: 'web',
        },
    });
};
