import React, { useContext, useEffect, useRef, useState } from 'react';
import { SearchMenuFilterBlockItem } from './search-menu-filter-block-item';
import Checkbox from './checkbox';
import { StateContext } from './state-provider';
import { px } from '../constants/Px';
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';
import { log } from '@craco/craco/dist/lib/logger';


export const SearchMenuFilterBlock = ({
  filter,
  onChange,
  selectedOptionsTitle,
  setSelectedOptionsTitle,
                                        filtersObject,
                                        scrollIndex,setScrollIndex,

}) => {

  const { selectedOptions, setSelectedOptions } = useContext(StateContext);
  const {isShowAllFilters, setIsShowAllFilters} =useContext(StateContext);
  const {save,setSave } = useContext(StateContext);
  const {scrollRef} =useContext(StateContext);
  const { selectedOptionsObjectFilters, setSelectedOptionsObjectFilters } = useContext(StateContext);

  const [selectedOption, setSelectedOption] = useState(null);

  const {filterRadiobutton, setFilterRadiobutton} = useContext(StateContext);

const {oneSelectedOption,setOneSelectedOption} = useContext(StateContext);

  useEffect(() => {
    (onChange && !filtersObject) && onChange(filter?.type === 'checkbox' ? selectedOptions : selectedOption);
  }, [selectedOptions, selectedOption]);

  useEffect(() => {
    (onChange && filtersObject) && onChange(selectedOptionsObjectFilters);
  }, [selectedOptionsObjectFilters]);

  console.log(oneSelectedOption);

  const toggleOption = (filter, option, title) => {
    setSave(false)
    setSelectedOptionsTitle((prev) => [...prev, title]);
    if(filter!==1 && filter!==5 ){
    const newOptions = selectedOptions.includes(option)
      ? selectedOptions.filter((item) => item !== option)
      : [...selectedOptions, option];
    setSelectedOptions(newOptions);}


    if(filter===1 || filter===5 ){
      const newOptions = oneSelectedOption[filter]?.includes(option)
        ? oneSelectedOption[filter].filter((item) => item !== option)
        : selectedOptionsObjectFilters[filter][0]==='free'?['free',option]:[option];

      setOneSelectedOption({...oneSelectedOption,[filter]:newOptions});
    }
    if(filtersObject){
      if(selectedOptionsObjectFilters[filter]){

        if(filter===1 || filter===5){
          if (selectedOptionsObjectFilters[filter]?.includes(option)) {
            const a = oneSelectedOption[filter].filter((item) => item !== option)
            setSelectedOptionsObjectFilters({...selectedOptionsObjectFilters,[filter]:a})
          }
          else {
            selectedOptionsObjectFilters[filter][0]==='free'?
              setSelectedOptionsObjectFilters({ ...selectedOptionsObjectFilters, [filter]: ['free',option] }):
              setSelectedOptionsObjectFilters({...selectedOptionsObjectFilters,[filter]:[option]})
          }}

        else{
          if(selectedOptionsObjectFilters[filter].includes(option)){
            const newOpt = selectedOptionsObjectFilters[filter].filter((item) => item !== option)
            setSelectedOptionsObjectFilters({...selectedOptionsObjectFilters,[filter]:newOpt})
          }
          else
            setSelectedOptionsObjectFilters({...selectedOptionsObjectFilters,[filter]:[...selectedOptionsObjectFilters[filter],option]})

        }
      }
    };}


  const cleanOptions = (e, filterTitle,value) => {
    let newArr = [];
    let newArrCommon = [];
    const arr = [];
    e?.map((el) => {
      arr.push(el.value);
    });
    const commonArray = [].concat(
      selectedOptionsObjectFilters[1],
      selectedOptionsObjectFilters[2],
      selectedOptionsObjectFilters[3],
      selectedOptionsObjectFilters[4],
      selectedOptionsObjectFilters[5],
      selectedOptionsObjectFilters[6],
      selectedOptionsObjectFilters[9],
      selectedOptionsObjectFilters[10],
      selectedOptionsObjectFilters[11],
      selectedOptionsObjectFilters[12],
    );

    if(filtersObject){

      selectedOptionsObjectFilters[value]?.map((elem)=>{
        !arr.includes(elem) && newArr.push(elem)
      })

      setSelectedOptionsObjectFilters({...selectedOptionsObjectFilters,[value]:newArr})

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

    let emptyArrays = Object.keys(selectedOptionsObjectFilters)
      .filter(key => (selectedOptionsObjectFilters[key].length === 0 && key!=='3')||( !selectedOptionsObjectFilters[key][0] && key!=='3' ))

    // if(selectedOptionsObjectFilters[12][0]==='' || !selectedOptionsObjectFilters[12][0]){
    //   emptyArrays.push(12)
    // }
    // if(selectedOptionsObjectFilters[7][0]===null){
    //   emptyArrays.push(7)
    // }

    setScrollIndex( emptyArrays.map((str) => parseInt(str, 10)))

  },[selectedOptionsObjectFilters])

  // console.log(scrollIndex);

  useEffect(()=>{
    setSelectedOptionsObjectFilters({...selectedOptionsObjectFilters,[8]:filterRadiobutton})
  },[filterRadiobutton])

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
