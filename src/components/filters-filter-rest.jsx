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
import {
  filterObjectBathData,
  filterObjectData23, filterObjectLandscapeData,
  filterObjectRestData,
  fishingFilterData2,
  textareaFiltersStyles,
} from '../constants/Component';
import { SearchMenuFilterBlockFiltersRest } from './search-menu-filter-block-filters-rest';
import StyledInput from './styled-input';

export const FiltersFilterRest = ({

                                scrollIndex,
                                setScrollIndex,

                              }) => {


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



  const [selectedObjectFiltersRest, setSelectedObjectFiltersRest] = useState({
    1: [],
    2: [''],
    3: [],
    4: [],
    5: [],
    6: [],
    7:[],
    8:[],
    9:[],
    10:[],
    11:[]

  });
  console.log(selectedObjectFiltersRest,'selectedObjectFiltersRest');

  const capitalizeFirstLetter = str => {
    if (typeof str === 'string' && str) return str?.charAt(0)?.toUpperCase() + str?.slice(1);
  };
  const handleInputChange = ( e,title) => {

    const text = capitalizeFirstLetter(e.target.value);
    setSelectedObjectFiltersRest({ ...selectedObjectFiltersRest, 2: [text] });
  };

  const handleInputChangeTextarea = ( key,value) => {

    const text = capitalizeFirstLetter(value);
    setSelectedObjectFiltersRest({ ...selectedObjectFiltersRest, 11: [text] });
  };

  const { isShowAllFilters, setIsShowAllFilters } = useContext(StateContext);
  return (
    <div>
      <div
        className="search-menu-item-filter-items"
        style={{
          paddingTop: px(20),
          paddingBottom: px(20),
        }}
      >
        {filterObjectRestData?.map(item => (
          <SearchMenuFilterBlockFiltersRest
            setScrollIndex={setScrollIndex}
            scrollIndex={scrollIndex}
            selectedOptionsTitle={selectedOptionsTitle}
            setSelectedOptionsTitle={setSelectedOptionsTitle}
            key={item?.value}
            filter={item}
            setIsShowFilters={setIsShowFilters}
            filtersObject
            selectedObjectFiltersRest={selectedObjectFiltersRest}
            setSelectedObjectFiltersRest={setSelectedObjectFiltersRest}
          />
        ))}
      </div>
      <div style={{paddingTop:px(20),paddingBottom:px(15)}}>
<StyledInput  isBorder onChange={handleInputChange} title={'Название объекта'} placeholder={'XXXXXXXX'} value={selectedObjectFiltersRest[2]}/>
      </div>
      <div className='flex flex-row' style={{paddingBottom:px(40),gap:px(71)}}> <p className='font-normal' style={{fontSize:px(20),lineHeight:px(26)}}>Номер</p>
        <p className='text-[#0A84FE]' style={{fontSize:px(20),lineHeight:px(26)}} >26</p></div>

      {!selectedObjectFiltersRest[1].includes('bath')?  <div
        className="search-menu-item-filter-items"
        style={{
          paddingTop: px(20),
          paddingBottom: px(20),
        }}
      >
        {filterObjectLandscapeData?.map(item => (
          <SearchMenuFilterBlockFiltersRest
            setScrollIndex={setScrollIndex}
            scrollIndex={scrollIndex}
            selectedOptionsTitle={selectedOptionsTitle}
            setSelectedOptionsTitle={setSelectedOptionsTitle}
            key={item?.value}
            filter={item}
            setIsShowFilters={setIsShowFilters}
            filtersObject
            selectedObjectFiltersRest={selectedObjectFiltersRest}
            setSelectedObjectFiltersRest={setSelectedObjectFiltersRest}
          />
        ))}
      </div>:
        <div
          className="search-menu-item-filter-items"
          style={{
            paddingTop: px(20),
            paddingBottom: px(20),
          }}
        >
          {filterObjectBathData?.map(item => (
            <SearchMenuFilterBlockFiltersRest
              setScrollIndex={setScrollIndex}
              scrollIndex={scrollIndex}
              selectedOptionsTitle={selectedOptionsTitle}
              setSelectedOptionsTitle={setSelectedOptionsTitle}
              key={item?.value}
              filter={item}
              setIsShowFilters={setIsShowFilters}
              filtersObject
              selectedObjectFiltersRest={selectedObjectFiltersRest}
              setSelectedObjectFiltersRest={setSelectedObjectFiltersRest}
            />
          ))}
        </div>}


          <>
            <div style={{ paddingTop: px(20), paddingBottom: px(20) }}>
              <p
                className="font-normal opacity-50"
                style={{ fontSize: px(20), lineHeight: px(26), paddingBottom: px(15) }}
              >
                Фото. Видео
              </p>
              <div>
                {/*<StyledGalleryFilters*/}
                {/*  index={galleryIndexPhoto}*/}
                {/*  data={data}*/}
                {/*  setIndex={setGalleryIndexPhoto}*/}
                {/*  setAddSlide={setAddSlidePhoto}*/}
                {/*  addSlide={addSlidePhoto}*/}
                {/*/>*/}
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
                {/*<StyledGalleryFilters*/}
                {/*  index={galleryIndexMap}*/}
                {/*  data={data}*/}
                {/*  setIndex={setGalleryIndexMap}*/}
                {/*  setAddSlide={setAddSlideMap}*/}
                {/*  addSlide={addSlideMap}*/}
                {/*/>*/}
              </div>
            </div>
            <div
              style={{ paddingTop: px(20), paddingBottom: px(20) }}
               ref={11 === Math.min(...scrollIndex)  ? scrollRef : null}
            >
              <p
                className="font-normal opacity-50"
                style={{ fontSize: px(20), lineHeight: px(26), paddingBottom: px(15) }}
              >
                Описание объекта
              </p>

              <ObjectDescriptionTextarea
                objectStyles={textareaFiltersStyles}
                value={selectedObjectFiltersRest[11]}
                setValue={handleInputChangeTextarea}
              />
              <div className="flex flex-row items-center justify-between">
                <Button
                  fontSize={20}
                  lineHeight={26}
                  height={60}
                  borderRadius={0}
                  color="#000"
                  bgColor="#fff"
                  onClick={() => setSelectedObjectFiltersRest({ ...selectedObjectFiltersRest, [11]: [''] })}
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
    </div>
  );
};

export default FiltersFilterRest;