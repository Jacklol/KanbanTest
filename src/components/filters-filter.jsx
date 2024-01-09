import React, { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getEvent } from '../actions/event';
import { px } from '../constants/Px';
import { eventObjectSelector } from '../selectors/get-event';
import Button from './button';
import { Icon } from './Icon';
import ObjectDescriptionTextarea from './object-description-textarea';
import { SearchMenuFilterBlock } from './search-menu-filter-block';
import { StateContext } from './state-provider';
import StyledGallery from './styled-gallery';
import StyledGalleryFilters from './styled-gallery-filters';
import { textareaFiltersStyles } from '../constants/Component';

export const FiltersFilter = ({
  item,
  arr,
  scrollIndex,
  setScrollIndex,
  id,
  show,
  setShow,
  date,
  setDataPickerId,
}) => {
  const { setSelectedOptionsObjectFilters, selectedOptionsObjectFilters } =
    useContext(StateContext);

  const [isShowFilters, setIsShowFilters] = useState(false);

  const [galleryIndexPhoto, setGalleryIndexPhoto] = useState(0);
  const [galleryIndexMap, setGalleryIndexMap] = useState(0);

  const [addSlidePhoto, setAddSlidePhoto] = useState(false);
  const [addSlideMap, setAddSlideMap] = useState(false);
  const dispatch = useDispatch();
  const { setSelectedOptionsTitle, selectedOptionsTitle } = useContext(StateContext);
  const data = useSelector(eventObjectSelector);
  useEffect(() => {
    dispatch(getEvent({ id: 12 }));
  }, []);

  const { scrollRef } = useContext(StateContext);

  // useEffect(() => {
  //   if (scrollIndex.length === 0) {
  //     if (save && scrollRef.current) {
  //       scrollRef.current.scrollIntoView({ behavior: 'smooth' });
  //     }
  //   }
  // }, [save]);

  const capitalizeFirstLetter = str => {
    if (typeof str === 'string' && str) return str?.charAt(0)?.toUpperCase() + str?.slice(1);
  };
  const handleInputChange = (key, value) => {
    const text = capitalizeFirstLetter(value);
    setSelectedOptionsObjectFilters({ ...selectedOptionsObjectFilters, 13: [text] });
  };

  const { isShowAllFilters, setIsShowAllFilters } = useContext(StateContext);
  return (
    <div>
      <div
        className="flex-column flex   border-b-[1px] border-solid border-[rgb(0,0,0,0.3)]"
        style={{
          paddingTop: item.id === 1 ? px(0) : item.id === 2 ? px(18) : px(20),
        }}
      >
        <div
          className="flex flex-row justify-between"
          style={{
            paddingBottom: item.id === 1 ? px(24.47) : item.id === 2 ? px(22.11) : px(25.37),
          }}
        >
          <div className="flex flex-row">
            <div style={{ width: px(42.67), marginRight: px(7.33) }}>
              <Icon
                type={item.iconType}
                width={item.iconWidth}
                height={item.iconHeight}
                viewBox={item.viewBox}
              />
            </div>
            <p className="font-normal " style={{ fontSize: px(20), lineHeight: px(26) }}>
              {item.title}
            </p>
          </div>
          <p
            className="font-normal text-[#0A84FE] "
            style={{ fontSize: px(15), lineHeight: px(20) }}
            onClick={() => {
              setIsShowFilters(!isShowFilters);
              setIsShowAllFilters(0);
            }}
          >
            {isShowFilters || isShowAllFilters === id ? 'скрыть' : 'показать'}
          </p>
        </div>
        {(isShowFilters || isShowAllFilters === id) && (
          <div
            className="search-menu-item-filter-items"
            style={{
              paddingTop: px(20),
              paddingBottom: px(20),
            }}
          >
            {arr.map(item => (
              <SearchMenuFilterBlock
                setScrollIndex={setScrollIndex}
                scrollIndex={scrollIndex}
                selectedOptionsTitle={selectedOptionsTitle}
                setSelectedOptionsTitle={setSelectedOptionsTitle}
                key={item?.value}
                filter={item}
                setIsShowFilters={setIsShowFilters}
                filtersObject
                show={show}
                setShow={setShow}
                date={date}
                setDataPickerId={setDataPickerId}
              />
            ))}
          </div>
        )}
        {(isShowFilters && item.id === 2) || (isShowAllFilters === id && item.id === 2) ? (
          <>
            <div style={{ paddingTop: px(20), paddingBottom: px(20) }}>
              <p
                className="font-normal opacity-50"
                style={{ fontSize: px(20), lineHeight: px(26), paddingBottom: px(15) }}
              >
                Фото. Видео
              </p>
              <div>
                <StyledGalleryFilters
                  index={galleryIndexPhoto}
                  data={data}
                  setIndex={setGalleryIndexPhoto}
                  setAddSlide={setAddSlidePhoto}
                  addSlide={addSlidePhoto}
                />
              </div>
            </div>
            <div style={{ paddingTop: px(20), paddingBottom: px(20) }}>
              <p
                className="font-normal opacity-50"
                style={{ fontSize: px(20), lineHeight: px(26), paddingBottom: px(15) }}
              >
                Схема. Размещение на карте
              </p>
              <div>
                <StyledGalleryFilters
                  index={galleryIndexMap}
                  data={data}
                  setIndex={setGalleryIndexMap}
                  setAddSlide={setAddSlideMap}
                  addSlide={addSlideMap}
                />
              </div>
            </div>
            <div
              style={{ paddingTop: px(20), paddingBottom: px(20) }}
              ref={
                selectedOptionsObjectFilters[13][0] === '' || !selectedOptionsObjectFilters[13]
                  ? scrollRef
                  : null
              }
            >
              <p
                className="font-normal opacity-50"
                style={{ fontSize: px(20), lineHeight: px(26), paddingBottom: px(15) }}
              >
                Описание объекта
              </p>

              <ObjectDescriptionTextarea
                objectStyles={textareaFiltersStyles}
                value={selectedOptionsObjectFilters[13]}
                setValue={handleInputChange}
              />
              <div className="flex flex-row items-center justify-between">
                <Button
                  fontSize={20}
                  lineHeight={26}
                  height={60}
                  borderRadius={0}
                  color="#000"
                  bgColor="#fff"
                  onClick={() =>
                    setSelectedOptionsObjectFilters({ ...selectedOptionsObjectFilters, [12]: [''] })
                  }
                >
                  Очистить
                </Button>
                <Button
                  style={{ width: px(141) }}
                  fontSize={20}
                  lineHeight={26}
                  height={60}
                  borderRadius={0}
                  color="#fff"
                >
                  Сохранить
                </Button>
              </div>
            </div>
          </>
        ) : (
          ''
        )}
      </div>
    </div>
  );
};

export default FiltersFilter;
