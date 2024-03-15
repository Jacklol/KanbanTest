/* eslint-disable no-restricted-syntax */
/* eslint-disable security/detect-object-injection */

export const toFormData = object => {
  const formData = new FormData();
  for (const key of Object.keys(object)) {
    // eslint-disable-next-line no-continue
    if (typeof object[key] === 'undefined') continue;
    else if (key === 'images') for (const item of object[key]) formData.append('images', item);
    else if (key === 'schemas') for (const item of object[key]) formData.append('schemas', item);
    else if (Array.isArray(object[key])) {
      if (typeof object[key][0] === 'object') {
        for (const [index, item] of object[key].entries()) {
          for (const [k, value] of Object.entries(item)) {
            formData.append(`${key}[${index}][${k}]`, value);
          }
        }
      } else {
        for (const [index, item] of object[key].entries()) {
          formData.append(`${key}[${index}]`, item);
        }
      }
    } else if (typeof object[key] === 'object') {
      for (const [k, value] of Object.entries(object[key])) {
        formData.append(`${key}[${k}]`, value);
      }
    } else formData.append(key, object[key]);
  }
  return formData;
};

export default toFormData;
