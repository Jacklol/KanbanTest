import React, { useContext, useEffect, useRef, useState } from 'react';
import { SearchMenuFilterBlockItem } from './search-menu-filter-block-item';
import Checkbox from './checkbox';
import { StateContext } from './state-provider';
import { px } from '../constants/Px';
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';
import { log } from '@craco/craco/dist/lib/logger';


export const SearchMenuFilterBlockFiltersRest = ({
                                        filter,
                                        onChange,
                                        selectedOptionsTitle,
                                        setSelectedOptionsTitle,
                                        filtersObject,
                                        scrollIndex,setScrollIndex,
                                        filtersObjectRest,
                                                   selectedObjectFiltersRest, setSelectedObjectFiltersRest

                                      }) => {

  const { selectedOptions, setSelectedOptions } = useContext(StateContext);
  const {isShowAllFilters, setIsShowAllFilters} =useContext(StateContext);
  const {save,setSave } = useContext(StateContext);
  const {scrollRef} =useContext(StateContext);


  const [selectedOption, setSelectedOption] = useState(null);

  const {filterRadiobutton, setFilterRadiobutton} = useContext(StateContext);

  const {oneSelectedOption,setOneSelectedOption} = useContext(StateContext);



  const toggleOption = (filter, option, title) => {
    setSave(false)
    setSelectedOptionsTitle((prev) => [...prev, title]);
    if(filter!==1 && filter!==5 && filter!==8 ){
      const newOptions = selectedOptions.includes(option)
        ? selectedOptions.filter((item) => item !== option)
        : [...selectedOptions, option];
      setSelectedOptions(newOptions);}


    if(filter===5 || filter===8){
      const newOptions = oneSelectedOption[filter]?.includes(option)
        ? oneSelectedOption[filter].filter((item) => item !== option)
        : [option];
      setOneSelectedOption({...oneSelectedOption,[filter]:newOptions});
    }

    if(filter===1 ){
      if(option==='bath'){
        const newOptions = oneSelectedOption[filter]?.includes(option)
          ? oneSelectedOption[filter].filter((item) => item !== option)
          : ['bath'];
        setOneSelectedOption({...oneSelectedOption,[filter]:newOptions});
      }
      if(option!=='bath')
        {
          if (oneSelectedOption[filter].includes('bath')) {
            const t = oneSelectedOption[filter].filter((item) => item !== 'bath');
              const newOptions = t?.includes(option)
                ? t.filter((item) => item !== option)
                : [...t, option];
              setOneSelectedOption({ ...oneSelectedOption,[filter]: newOptions });
            // }
          } else {
            if(oneSelectedOption[filter].length===0){
              setOneSelectedOption({ ...oneSelectedOption,[filter]: [option] });
            }
            else {
              const newOptions = oneSelectedOption[filter]?.includes(option)
                ? oneSelectedOption[filter].filter((item) => item !== option)
                : [...oneSelectedOption[filter],option];
              setOneSelectedOption({ ...oneSelectedOption, [filter]: newOptions });
            }

          }
        }

    }





          if(filter===5 || filter===8){
            const newOptions = selectedObjectFiltersRest[filter]?.includes(option)
              ? selectedObjectFiltersRest[filter]?.filter((item) => item !== option)
              : [ option];
            setSelectedObjectFiltersRest({...selectedObjectFiltersRest,[filter]:newOptions})
           }

          if(filter===1  ){
            if(option === 'bath')
            {if (selectedObjectFiltersRest[filter]?.includes(option)) {

              const a = oneSelectedOption[filter].filter((item) => item !== option);
              setSelectedObjectFiltersRest({ ...selectedObjectFiltersRest, [filter]: a });
            }
            else
            {
              setSelectedObjectFiltersRest({ ...selectedObjectFiltersRest, [filter]: [option] })
            }}
            if(option !== 'bath'){
              const as = selectedObjectFiltersRest[filter].filter((item) => item !== 'bath')

              if(as.includes(option)){
                const newOpt = as.filter((item) => item !== option)
                setSelectedObjectFiltersRest({...selectedObjectFiltersRest,[filter]:newOpt})
              }
              else{
                setSelectedObjectFiltersRest({...selectedObjectFiltersRest,[filter]:[...as,option]})

            }}}



          else{

            if(selectedObjectFiltersRest[filter].includes(option)){
              const newOpt = selectedObjectFiltersRest[filter].filter((item) => item !== option)
              setSelectedObjectFiltersRest({...selectedObjectFiltersRest,[filter]:newOpt})
            }
            else
              setSelectedObjectFiltersRest({...selectedObjectFiltersRest,[filter]:[...selectedObjectFiltersRest[filter],option]})

          }

}

  const cleanOptions = (e, filterTitle,value) => {
    let newArr = [];
    let newArrCommon = [];
    const arr = [];
    e?.map((el) => {
      arr.push(el.value);
    });
    const commonArray = [].concat(
      selectedObjectFiltersRest[1],
      selectedObjectFiltersRest[4],
      selectedObjectFiltersRest[7],
      selectedObjectFiltersRest[9],
      selectedObjectFiltersRest[10],
      selectedObjectFiltersRest[11],

    );

    if(filtersObject){

      selectedObjectFiltersRest[value]?.map((elem)=>{
        !arr.includes(elem) && newArr.push(elem)
      })

      setSelectedObjectFiltersRest({...selectedObjectFiltersRest,[value]:newArr})

      commonArray.map((elem) => {
        !arr.includes(elem) && newArrCommon.push(elem);
      });
      setSelectedOptions(newArrCommon);
    }
    else {
      selectedOptions?.map((elem) => {
        !arr.includes(elem) && newArr.push(elem);
      });
      setSelectedOptions(newArr);
    }

    setSelectedOptionsTitle(selectedOptionsTitle.filter((item) => item !== filterTitle));
  };





  // useEffect(()=>{
  //   // console.log(save,'save');
  //   // console.log(isShowAllFilters,'isShowAllFilters');
  //   // console.log(scrollRef.current,'scrollRef');
  //   // console.log(filter.id,'filter.id');
  //   // console.log(scrollIndex,'scrollIndex');
  //   if(isShowAllFilters!==0) {
  //     // console.log('000000000000000');
  //     if (save && scrollRef.current) {
  //       // console.log('rgbrhgbrhb');
  //
  //
  //         scrollRef.current.scrollIntoView({ behavior: 'smooth' });
  //
  //     }
  //   }
  //
  //
  // },[save,scrollRef.current])


//console.log(selectedOptionsObjectFilters,'selectedObjFil');

  useEffect(()=>{
    console.log(save);
    console.log(scrollRef.current);
    console.log(filter.value);

      if (save && scrollRef.current) {
        scrollRef.current.scrollIntoView({ behavior: 'smooth' });

      }


  },[save,scrollRef.current])

  useEffect(()=>{

    let emptyArrays = Object.keys(selectedObjectFiltersRest)
      .filter(key => (selectedObjectFiltersRest[key].length === 0 && key!=='3')||( !selectedObjectFiltersRest[key][0] && key!=='3' ))

    // if(selectedOptionsObjectFilters[12][0]==='' || !selectedOptionsObjectFilters[12][0]){
    //   emptyArrays.push(12)
    // }
    // if(selectedOptionsObjectFilters[7][0]===null){
    //   emptyArrays.push(7)
    // }

   const numberArray = emptyArrays.map((str) => parseInt(str, 10))

    const scrollArray = selectedObjectFiltersRest[1].includes('bath')?(numberArray.filter(item => (item > 6 && item < 12))):numberArray.filter(item=> (item >= 1 && item < 7) || item === 11)

    setScrollIndex(scrollArray)

  },[selectedObjectFiltersRest])

   console.log(scrollIndex);


  return (
    <>
      {filter.type === 'checkbox' ? (
        <div className='search-menu-filter-block'>
          <div className='search-menu-filter-block-top'>
            <h4 style={{
              color: (save && filter.id!==3 && scrollIndex.includes(filter.value)) && 'red'
            }}
                ref={filter.value === Math.min(...scrollIndex)  ? scrollRef : null}>{filter.title}</h4>
            {selectedOptionsTitle?.includes(filter.title) && (
              <div
                className={`search-menu-filter-block-reset`}
                onClick={() => cleanOptions(filter.options, filter.title,filter.value)}
              >
                сбросить
              </div>
            )}
          </div>
          <div className='search-menu-filter-block-bottom'>
            {filter.options.map((option) => (
              <SearchMenuFilterBlockItem
                key={option.label}
                option={option}
                isSelected={selectedOptions?.includes(option?.value) || oneSelectedOption[filter.value]?.includes(option?.value)}
                toggleOption={() => toggleOption(filter?.value,option?.value, filter?.title)}
                save={save}
                setSave={setSave}
              />
            ))}
          </div>
        </div>
      ) : (
        <div
          style={{
            marginBottom: filtersObject?px(40):px(19),
          }}
          className='search-menu-filter-block-game'
        >
          {filter.options.map((option, index) => {
            const isChecked =
              selectedOption == null ? index === 0 : selectedOption === option?.value;
            const isCheckedFilters =  filterRadiobutton.length===0  ? false : filterRadiobutton === option?.value;

            return (
              <div

                key={option.label}
                className={`search-menu-filter-block-game-item ${isChecked ? 'selected' : ''}`}
                onClick={() => setFilterRadiobutton(option?.value)}
              >
                <div className='search-menu-filter-block-game-content'>
                  <div className='search-menu-filter-block-game-svg'>
                    <Icon
                      type={TypesIcon.GAMES}
                      width={px(24.128)}
                      height={px(26.848)}
                      viewBox={'0 0 24.128 26.848'}
                    />
                  </div>
                  <div>
                    <h3>{filter.title}</h3>
                    <p>{option.label}</p>
                  </div>
                </div>
                <Checkbox checked={filtersObject?isCheckedFilters:isChecked} />
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};
