import { request } from '@/helpers/api/request';




export const verify = async (data) => {
    await request({
        url: `auth/verify`,
        method: 'POST',
        data
    });
};