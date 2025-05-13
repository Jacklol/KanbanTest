/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
/* eslint-disable unicorn/no-array-for-each */
import { addDeparture, updateDeparture } from '@/api/departure';
import { deleteImage } from '@/api/image';
import { urlToBlob } from '@/new-architecture/utils/blob';

export const handleDeparturePhotos = async (oldFields, fields, setFields, id) => {
  const { departures: newDeparturePhotos = [] } = fields;
  const { departures: oldDeparturePhotos = [] } = oldFields;
  const oldMap = new Map();
  oldDeparturePhotos.forEach(image => {
    oldMap.set(image.id, image);
  });

  const imagesToDelete = [];
  const imagesToAdd = [];
  const imagesToUpdate = [];

  newDeparturePhotos.forEach(newImage => {
    if (newImage.id && oldMap.has(newImage.id)) {
      const oldImage = oldMap.get(newImage.id);
      if (newImage.src !== oldImage.src || (newImage.first !== oldImage.first && newImage.first)) {
        imagesToUpdate.push({ old: oldImage, new: newImage });
      }
    } else {
      imagesToAdd.push(newImage);
    }
  });

  oldDeparturePhotos.forEach(oldImage => {
    const exists = newDeparturePhotos.some(newImage => newImage.id === oldImage.id);
    if (!exists) {
      imagesToDelete.push(oldImage);
    }
  });

  for (const image of imagesToDelete) {
    try {
      await deleteImage({ id: image.id });
      setFields(prev => ({
        ...prev,
        departures: prev.departures.filter(img => img.id !== image.id),
      }));
    } catch (error) {
      console.error('Ошибка при удалении прикрепления:', error);
    }
  }
  for (const { old, new: newImage } of imagesToUpdate) {
    try {
      const formData = new FormData();
      formData.append('priority', newImage.first ? 1 : 0);
      formData.append('profileId', id);
      if (old.src !== newImage.src) formData.append('file', await urlToBlob(newImage.src));

      const response = await updateDeparture({ data: formData, id: old.id });
      const newImagesArr = response.data?.images.map(img => ({
        id: img.id,
        src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${img.url}`,
        first: img.priority === 1,
      }));
      setFields(prev => ({
        ...prev,
        departures: newImagesArr,
      }));
    } catch (error) {
      console.error('Ошибка при обновлении прикрепления:', error);
    }
  }

  for (const image of imagesToAdd) {
    if (image?.src) {
      try {
        const formData = new FormData();
        formData.append('files', await urlToBlob(image.src));
        formData.append('priority', image.first ? 1 : 0);
        const response = await addDeparture({ data: formData, id });

        const newImagesArr = response.data?.images.map(img => ({
          id: img.id,
          src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${img.url}`,
          first: img.priority === 1,
        }));

        setFields(prev => ({
          ...prev,
          departures: newImagesArr,
        }));
      } catch (error) {
        console.error('Ошибка при добавлении прикрепления:', error);
      }
    }
  }
};
