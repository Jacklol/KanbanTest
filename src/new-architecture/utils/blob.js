export const urlToBlob = async url => fetch(url).then(r => r.blob());
