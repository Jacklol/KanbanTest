import React, { useContext, useEffect, useState } from 'react';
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
                                        filtersObject
}) => {

  const { selectedOptions, setSelectedOptions } = useContext(StateContext);

  const { selectedOptionsObjectFilters, setSelectedOptionsObjectFilters } = useContext(StateContext);

  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    (onChange && !filtersObject) && onChange(filter?.type === 'checkbox' ? selectedOptions : selectedOption);
  }, [selectedOptions, selectedOption]);

  useEffect(() => {
    (onChange && filtersObject) && onChange(selectedOptionsObjectFilters);
  }, [selectedOptionsObjectFilters]);

  const toggleOption = (filter, option, title) => {
    setSelectedOptionsTitle((prev) => [...prev, title]);
    const newOptions = selectedOptions.includes(option)
      ? selectedOptions.filter((item) => item !== option)
      : [...selectedOptions, option];

    setSelectedOptions(newOptions);

    if(filtersObject){
      if(selectedOptionsObjectFilters[filter]){
        if(selectedOptionsObjectFilters[filter].includes(option)){
          const newOpt = selectedOptionsObjectFilters[filter].filter((item) => item !== option)
          setSelectedOptionsObjectFilters({...selectedOptionsObjectFilters,[filter]:newOpt})
        }
        else
          setSelectedOptionsObjectFilters({...selectedOptionsObjectFilters,[filter]:[...selectedOptionsObjectFilters[filter],option]})



      }

    }
  };

   // console.log(selectedOptionsObjectFilters);


  const cleanOptions = (e, filterTitle,value) => {
    let newArr = [];
    let newArrCommon = [];
    const arr = [];
    e?.map((el) => {
      arr.push(el.value);
    });
    const commonArray = [].concat(
      selectedOptionsObjectFilters.place,
      selectedOptionsObjectFilters.landscape,
      selectedOptionsObjectFilters.conditions,
      selectedOptionsObjectFilters.objectOnPlace,
      selectedOptionsObjectFilters.ObjectType,
      selectedOptionsObjectFilters.ObjectConvinience,
      selectedOptionsObjectFilters.discipline,
      selectedOptionsObjectFilters.direction,
      selectedOptionsObjectFilters.addConditions,
      selectedOptionsObjectFilters.fishTypes,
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



  return (
    <>
      {filter.type === 'checkbox' ? (
        <div className='search-menu-filter-block'>
          <div className='search-menu-filter-block-top'>
            <h4>{filter.title}</h4>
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
                isSelected={selectedOptions?.includes(option?.value)}
                toggleOption={() => toggleOption(filter?.value,option?.value, filter?.title)}
              />
            ))}
          </div>
        </div>
      ) : (
        <div
          style={{
            marginBottom: px(19),
          }}
          className='search-menu-filter-block-game'
        >
          {filter.options.map((option, index) => {
            const isChecked =
              selectedOption == null ? index === 0 : selectedOption === option?.value;

            return (
              <div
                key={option.label}
                className={`search-menu-filter-block-game-item ${isChecked ? 'selected' : ''}`}
                onClick={() => setSelectedOption(option?.value)}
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
                <Checkbox checked={isChecked} />
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};
