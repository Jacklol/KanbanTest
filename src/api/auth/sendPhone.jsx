import { request } from '@/helpers/api/request';


export const sendPhone = async (tel) => {
    await request({
        url: 'web/auth/phone',
        method: 'POST',
        data: {
            phoneNumber: tel,
            clientRequestType: 'website',
        },
    });
};
