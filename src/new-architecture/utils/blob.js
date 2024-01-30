/* eslint-disable unicorn/prefer-add-event-listener */
export const urlToBlob = async url =>
  fetch(url)
    .then(r => r.blob())
    .then(blobFile => new File([blobFile], 'image.jpg', { type: 'image/jpeg' }));
