import React, { useContext, useEffect, useState } from 'react';


import { px } from '../constants/Px';
import Button from './button';
import CreateSimilarFilters from './create-similar-filters';
import FiltersFilter from './filters-filter';
import PropageteFilter from './propagete-filter';
import { StateContext } from './state-provider';
import { Modal } from './Modal/modal';
import FiltersFilterRest from './filters-filter-rest';

export const Filter = ({ setShowFilters }) => {
  const [showModal,setSowModal]=useState(false)
  const { save, setSave } = useContext(StateContext);
  const [scrollIndex, setScrollIndex] = useState([1]);
  const { isShowAllFilters, setIsShowAllFilters } = useContext(StateContext);
  const { scrollRef } = useContext(StateContext);

  const modalType = true
  useEffect(()=>{
      if (isShowAllFilters !== 0) {

        if (save && scrollRef.current) {
          scrollRef.current.scrollIntoView({ behavior: 'smooth' });

        }
      }


  },[save,scrollRef.current])


  const scrollToBlock = () => {
    setSave(true);

    if (

      scrollIndex.includes(8) ||
      scrollIndex.includes(9) ||
      scrollIndex.includes(10) ||
      scrollIndex.includes(11)|| scrollIndex.includes(12)
    ) {
      setIsShowAllFilters(3);
    }
    if (
      scrollIndex.includes(4) ||
      scrollIndex.includes(5) ||
      scrollIndex.includes(6) ||
      scrollIndex.includes(7)
    ) {
      setIsShowAllFilters(2);
    }
    if (scrollIndex.includes(1) || scrollIndex.includes(2) || scrollIndex.includes(3)) {
      setIsShowAllFilters(1);
    }
    if  (scrollIndex.length === 12) {
      setIsShowAllFilters(1);
    }
    if(scrollIndex.length===0){
      setIsShowAllFilters(0);
    }
  };



  return (
    <>
      <div
        className="m-auto rounded-[15%] border-[1px] border-solid border-[black]"
        style={{
          width: px(90),
          height: px(90),
          marginTop: px(20),
          marginBottom: px(20),
        }}
      />
      <p className="font-light" style={{ fontSize: px(32), lineHeight: px(43) }}>
        Фильтр
      </p>
      <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
        Создайте Условия и Описание
      </p>

      <div
        className="flex-column flex "
        style={{ marginTop: px(25), gap: px(15), marginBottom: px(37.9) }}
      >
        <div className="flex flex-row items-center justify-between">
          <p className="font-normal opacity-50" style={{ fontSize: px(20), lineHeight: px(26) }}>
            Сектор
          </p>
          <p
            className="font-normal text-[#0A84FE]"
            style={{ fontSize: px(15), lineHeight: px(20) }}
          >
            Сбросить
          </p>
        </div>
        <div className="flex flex-row items-center">
          <p
            className="font-normal "
            style={{ fontSize: px(20), lineHeight: px(26), marginRight: px(34) }}
          >
            Номер
          </p>
          <p
            className="font-normal text-[#FF0A0A]"
            style={{ fontSize: px(15), lineHeight: px(20) }}
          >
            Задать номер
          </p>
        </div>
      </div>

      <div style={{ paddingBottom: px(20) }}>
        {<FiltersFilterRest scrollIndex={scrollIndex}

            setScrollIndex={setScrollIndex}
        />}
        {/*{menuObjectFiltersData.map(item => (*/}
        {/*  <FiltersFilter*/}
        {/*    id={item.id}*/}
        {/*    scrollIndex={scrollIndex}*/}
        {/*    setScrollIndex={setScrollIndex}*/}
        {/*    item={item}*/}
        {/*    arr={*/}
        {/*      item.id === 1 ? filterPlaceData : item.id === 2 ? filterObjectData : fishingFilterData*/}
        {/*    }*/}
        {/*  />*/}
        {/*))}*/}
      </div>
      {!modalType &&<><CreateSimilarFilters />
        <PropageteFilter /></> }


      <div style={{ marginTop: px(20), marginBottom: px(20) }}>
        <Button
          style={{ width: '100%' }}
          fontSize={20}
          lineHeight={26}
          height={60}
          borderRadius={0}
          onClick={modalType?(()=>setSave(true)):scrollToBlock}
        >
          Сохранить
        </Button>
        <p
          className="w-full text-center font-normal text-[#FA0303]"
          style={{ fontSize: px(15), lineHeight: px(20), marginTop: px(20) }}
          onClick={() => {
            setSowModal(true)
          }}
        >
          Удалить
        </p>
      </div>{
        showModal &&  <Modal onClose={setSowModal} data={{ title: 'Вы действительно хотите удалить', buttonLeftText: 'Нет', buttonRightText: 'Да' }} />

    }
    </>
  );
};

export default Filter;
