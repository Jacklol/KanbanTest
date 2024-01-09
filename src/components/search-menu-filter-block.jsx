import { log } from '@craco/craco/dist/lib/logger';
import React, { useContext, useEffect, useRef, useState } from 'react';

import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import Checkbox from './checkbox';
import { Icon } from './Icon';
import { SearchMenuFilterBlockItem } from './search-menu-filter-block-item';
import { StateContext } from './state-provider';

export const SearchMenuFilterBlock = ({
  filter,
  onChange,
  selectedOptionsTitle,
  setSelectedOptionsTitle,
  filtersObject,
  scrollIndex,
  setScrollIndex,
  show,
  setShow,
  date,
  setDataPickerId,
}) => {
  const { selectedOptions, setSelectedOptions } = useContext(StateContext);
  const { isShowAllFilters, setIsShowAllFilters } = useContext(StateContext);
  const { save, setSave } = useContext(StateContext);
  const { scrollRef } = useContext(StateContext);
  const { selectedOptionsObjectFilters, setSelectedOptionsObjectFilters } =
    useContext(StateContext);

  const [selectedOption, setSelectedOption] = useState(null);

  const { oneSelectedOption, setOneSelectedOption } = useContext(StateContext);

  useEffect(() => {
    onChange &&
      !filtersObject &&
      onChange(filter?.type === 'checkbox' ? selectedOptions : selectedOption);
  }, [selectedOptions, selectedOption]);

  useEffect(() => {
    onChange && filtersObject && onChange(selectedOptionsObjectFilters);
  }, [selectedOptionsObjectFilters]);

  const toggleOption = (filter, option, title) => {
    setSave(false);
    setSelectedOptionsTitle(prev => [...prev, title]);

    if (filter !== 1 && filter !== 5) {
      const newOptions = selectedOptions.includes(option)
        ? selectedOptions.filter(item => item !== option)
        : [...selectedOptions, option];
      setSelectedOptions(newOptions);
    }

    if (filter === 1 || filter === 5) {
      const newOptions = oneSelectedOption.includes(option)
        ? oneSelectedOption.filter(item => item !== option)
        : selectedOptionsObjectFilters[filter][0] === 'free'
          ? ['free', option]
          : [option];

      setOneSelectedOption(newOptions);
    }

    if (filtersObject && selectedOptionsObjectFilters[filter]) {
      if (filter === 1 || filter === 5) {
        if (selectedOptionsObjectFilters[filter].includes(option)) {
          const newOpt = selectedOptionsObjectFilters[filter].filter(item => item !== option);
          setSelectedOptionsObjectFilters({ ...selectedOptionsObjectFilters, [filter]: newOpt });
        } else {
          const newFilterOptions =
            selectedOptionsObjectFilters[filter][0] === 'free' ? ['free', option] : [option];
          setSelectedOptionsObjectFilters({
            ...selectedOptionsObjectFilters,
            [filter]: newFilterOptions,
          });
        }
      } else {
        const newOpt = selectedOptionsObjectFilters[filter].includes(option)
          ? selectedOptionsObjectFilters[filter].filter(item => item !== option)
          : [...selectedOptionsObjectFilters[filter], option];

        setSelectedOptionsObjectFilters({
          ...selectedOptionsObjectFilters,
          [filter]: newOpt,
        });
      }
    }
  };

  const cleanOptions = (e, filterTitle, value) => {
    const newArr = [];
    const newArrCommon = [];
    const arr = [];
    e?.map(el => {
      arr.push(el.value);
    });
    const commonArray = [].concat(
      selectedOptionsObjectFilters[1],
      selectedOptionsObjectFilters[2],
      selectedOptionsObjectFilters[3],
      selectedOptionsObjectFilters[4],
      selectedOptionsObjectFilters[5],
      selectedOptionsObjectFilters[6],
      selectedOptionsObjectFilters[7],
      selectedOptionsObjectFilters[8],
      selectedOptionsObjectFilters[9],
      selectedOptionsObjectFilters[10],
    );

    if (filtersObject) {
      selectedOptionsObjectFilters[value]?.map(elem => {
        !arr.includes(elem) && newArr.push(elem);
      });

      setSelectedOptionsObjectFilters({ ...selectedOptionsObjectFilters, [value]: newArr });

      commonArray.map(elem => {
        !arr.includes(elem) && newArrCommon.push(elem);
      });
      setSelectedOptions(newArrCommon);
    } else {
      selectedOptions?.map(elem => {
        !arr.includes(elem) && newArr.push(elem);
      });
      setSelectedOptions(newArr);
    }

    setSelectedOptionsTitle(selectedOptionsTitle.filter(item => item !== filterTitle));
  };

  useEffect(() => {
    // console.log(save, 'save');
    // console.log(isShowAllFilters, 'isShowAllFilters');
    // console.log(scrollRef.current, 'scrollRef');
    // console.log(filter.id, 'filter.id');
    // console.log(scrollIndex, 'scrollIndex');
    if (isShowAllFilters !== 0) {
      // console.log('000000000000000');
      if (save && scrollRef.current) {
        // console.log('rgbrhgbrhb');

        scrollRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [save, scrollRef.current]);

  // console.log(selectedOptionsObjectFilters, 'selectedObjFil');

  useEffect(() => {
    const emptyArrays = Object.keys(selectedOptionsObjectFilters).filter(
      key => selectedOptionsObjectFilters[key].length === 0 && key !== '3',
    );

    if (selectedOptionsObjectFilters[12][0] === '' || !selectedOptionsObjectFilters[12][0]) {
      emptyArrays.push(12);
    }

    setScrollIndex(emptyArrays.map(str => Number.parseInt(str, 10)));

    // return ()=>{
    //         setScrollIndex([])
    // }
  }, [selectedOptionsObjectFilters]);

  return (
    <>
      {filter.type === 'checkbox' ? (
        <div className="search-menu-filter-block">
          <div className="search-menu-filter-block-top">
            <h4
              style={{
                color: save && filter.id !== 3 && scrollIndex.includes(filter.value) && 'red',
              }}
              ref={filter.value === Math.min(...scrollIndex) ? scrollRef : null}
            >
              {filter.title}
            </h4>
            {selectedOptionsTitle?.includes(filter.title) && (
              <div
                className="search-menu-filter-block-reset"
                onClick={() => cleanOptions(filter.options, filter.title, filter.value)}
              >
                сбросить
              </div>
            )}
          </div>
          <div className="search-menu-filter-block-bottom">
            {filter.options.map(option => (
              <SearchMenuFilterBlockItem
                key={option.label}
                option={option}
                isSelected={
                  selectedOptions?.includes(option?.value) ||
                  oneSelectedOption?.includes(option?.value)
                }
                toggleOption={() => toggleOption(filter?.value, option?.value, filter?.title)}
                save={save}
                setSave={setSave}
                show={show}
                setShow={setShow}
                date={date}
                setDataPickerId={setDataPickerId}
              />
            ))}
          </div>
        </div>
      ) : (
        <div
          style={{
            marginBottom: filtersObject ? px(40) : px(19),
          }}
          className="search-menu-filter-block-game"
        >
          {filter.options.map((option, index) => {
            const isChecked =
              selectedOption == undefined ? index === 0 : selectedOption === option?.value;

            return (
              <div
                key={option.label}
                className={`search-menu-filter-block-game-item ${isChecked ? 'selected' : ''}`}
                onClick={() => setSelectedOption(option?.value)}
              >
                <div className="search-menu-filter-block-game-content">
                  <div className="search-menu-filter-block-game-svg">
                    <Icon
                      type={TypesIcon.GAMES}
                      width={px(24.128)}
                      height={px(26.848)}
                      viewBox="0 0 24.128 26.848"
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
