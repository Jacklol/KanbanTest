import { request } from '@/helpers/api/request';

export const authRefresh = async () => {
  try {
    const response =  await request({
      url: `auth/refresh`,
      method: 'GET',
  
    })
    return response;
  } catch (error) {
    
  }




};
