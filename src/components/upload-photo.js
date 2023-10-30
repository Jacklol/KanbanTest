import { createPhoto, getPhoto } from '@/actions/incident';
import { Preloader } from '@/components/Preloader';
import { colors } from '@/constants/Colors';
import { photoType } from '@/types/Models';
import { TypesIcon } from '@/types/TypesIcon';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import ImageCard from '../ImageCard';
import * as S from './styled';

export const UploadPhotoWithMiniature = ({ name, title, titleElement, className, parentClassName, handlerChange, value }) => {
  const [imgSrc, setImgSrc] = useState('');

  const [isHovered, setIsHovered] = useState(false);
  const [isLoading, setLoading] = useState(false);

  const dispatch = useDispatch();

  const [error, setError] = useState('');

  const acceptFileType = 'image/*,.png,.jpg,.svg,.jpeg';

  const maxFileSize = 32 * 1024 * 1024;

  const onChangeHandler = async (event) => {
    if (event.currentTarget.files) {
      const [file] = event.currentTarget.files;
      setLoading(true);
      setError('');

      if (file.size > maxFileSize) {
        setError('Ваш файл превысил разрешенный размер в 32MB');
        setLoading(false);
        return;
      }

      if (!acceptFileType.includes(file.type.split('/')[1])) {
        setError('Ваш тип файла не может быть загружен');
        setLoading(false);
        return;
      }

      const reader = new FileReader();

      reader.readAsDataURL(file);
      const { payload } = await dispatch(createPhoto({ file: file }));

      if (payload instanceof Error) {
        setError(payload.message);
      } else {
        const getPhotoUrlResponse = await dispatch(getPhoto({ id: payload.id, type: photoType.ORIGINAL_PATH }));
        setImgSrc(getPhotoUrlResponse.payload?.data?.url);
        handlerChange(name, payload?.id, false);
      }

      setLoading(false);
    }
  };

  useEffect(() => {
    const manageEffect = async () => {
      if (value) {
        const getPhotoUrlResponse = await dispatch(getPhoto({ id: value, type: photoType.ORIGINAL_PATH }));
        setImgSrc(getPhotoUrlResponse.payload.data.url);
      }
    };
    manageEffect();
  }, [value]);
  
  return (
    <S.StyledWrapper className={parentClassName}>
      {title ? <S.StyledTitle>{title}</S.StyledTitle> : titleElement}
      {isLoading ? (
        <Preloader title="" style={{ padding: '50px 0' }} />
      ) : (
        <S.StyledChooseFileWrapper className={className}>
          {imgSrc ? (
            <S.StyledImageWrapper onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} onClick={() => setImgSrc('')}>
              <ImageCard viewImageUrl={imgSrc} imageUrl={imgSrc} width={140} height={88} />
              {isHovered && (
                <S.StyledDeleteOverlay>
                  <S.StyledIcon type={TypesIcon.CLOSE} color={colors.white} viewBox="0 0 15 15" />
                </S.StyledDeleteOverlay>
              )}
            </S.StyledImageWrapper>
          ) : (
            <div>
              <S.StyledLabel htmlFor="upload">
                <S.StyledIconWrapper />
                <S.DownloadSpan>Нажмите чтобы загрузить</S.DownloadSpan>
                <S.DragAndDropSpan>либо перетащите сюда</S.DragAndDropSpan>
              </S.StyledLabel>
              <S.StyledInput id="upload" type="file" onChange={onChangeHandler} accept={acceptFileType} />
            </div>
          )}
        </S.StyledChooseFileWrapper>
      )}
      {error && <S.StyledInfoText>(Не больше 32MB)</S.StyledInfoText>}
      <S.StyledErrorMessage>{error}</S.StyledErrorMessage>
    </S.StyledWrapper>
  );
};
