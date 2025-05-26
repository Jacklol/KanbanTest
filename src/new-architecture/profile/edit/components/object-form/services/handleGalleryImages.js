/* eslint-disable no-console */
/* eslint-disable no-shadow */
/* eslint-disable unicorn/no-array-for-each */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
import { nanoid } from '@reduxjs/toolkit';

import { urlToBlob } from '@/new-architecture/utils/blob';

import {
  addAttachment,
  deleteAttachment,
  updateAttachment,
} from '../../../../../../api/attachment';

export async function handleGalleryImages(oldFields, fields, setFields, id) {
  const { gallery: newGallery = [] } = fields;
  const { gallery: oldGallery = [] } = oldFields;

  const oldMap = new Map();
  oldGallery.forEach(image => {
    oldMap.set(image.id, image);
  });

  const imagesToAdd = [];
  const imagesToUpdate = [];
  const imagesToDelete = [];

  newGallery.forEach(newImage => {
    if (newImage.id && oldMap.has(newImage.id)) {
      const oldImage = oldMap.get(newImage.id);
      if (newImage.src !== oldImage.src || (newImage.first !== oldImage.first && newImage.first)) {
        imagesToUpdate.push({ old: oldImage, new: newImage });
      }
    } else {
      imagesToAdd.push(newImage);
    }
  });

  oldGallery.forEach(oldImage => {
    const exists = newGallery.some(newImage => newImage.id === oldImage.id);
    if (!exists) {
      imagesToDelete.push(oldImage);
    }
  });

  for (const { id } of imagesToDelete) {
    try {
      await deleteAttachment({ id });
      setFields(prev => ({
        ...prev,
        gallery: prev.gallery.filter(att => att.id !== id),
      }));
    } catch (error) {
      console.error(`Ошибка при удалении прикрепления ${id}:`, error);
    }
  }

  for (const { new: newImage, old } of imagesToUpdate) {
    if (newImage?.src) {
      try {
        const formData = new FormData();

        if (newImage.src !== old.src) formData.append('file', await urlToBlob(newImage.src));
        formData.append('priority', newImage.first ? 1 : 0);
        formData.append('eventId', id);
        formData.append('type', 'GALLERY');

        const { data } = await updateAttachment({ id: newImage.id, data: formData });
        const resImage = {
          src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${data.imageUrl}`,
          id: data.id,
          key: nanoid(),
          type: data.type,
          first: data.priority === 1,
        };

        setFields(prev => ({
          ...prev,
          gallery: prev.gallery.map(item =>
            item.id === newImage.id ? resImage : { ...item, first: resImage ? false : item.first },
          ),
        }));
      } catch (error) {
        console.error(`Ошибка при обновлении прикрепления ${newImage.id}:`, error);
      }
    }
  }

  for (const image of imagesToAdd) {
    if (image?.src) {
      try {
        const formData = new FormData();
        formData.append('file', await urlToBlob(image.src));
        formData.append('eventId', id);
        formData.append('type', 'GALLERY');
        formData.append('priority', image.first ? 1 : 0);
        const { data } = await addAttachment(formData);
        const newImage = {
          src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${data.imageUrl}`,
          id: data.id,
          key: nanoid(),
          type: data.type.toLowerCase(),
          first: data.priority === 1,
        };

        setFields(prev => ({
          ...prev,
          gallery: [...prev.gallery, newImage],
        }));
      } catch (error) {
        console.error('Ошибка при добавлении прикрепления:', error);
      }
    }
  }
}
