import React, { useContext, useEffect, useState } from "react"
import { SearchMenuFilterBlockItem } from "./search-menu-filter-block-item"
import Checkbox from "./checkbox"
import { StateContext } from "./state-provider"
import { px } from "../constants/Px"
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';
import { LOGOUT } from '../actions/auth';
import { log } from '@craco/craco/dist/lib/logger';

export const SearchMenuFilterBlock = ({ filter, onChange, position }) => {
    const { selectedOptions, setSelectedOptions } = useContext(StateContext);

    const [selectedOption, setSelectedOption] = useState(null)

    useEffect(() => {
        onChange &&
            onChange(
                filter?.type === "checkbox" ? selectedOptions : selectedOption
            )
    }, [selectedOptions, selectedOption])

    const toggleOption = (option) => {
        const newOptions = selectedOptions.includes(option)
            ? selectedOptions.filter((item) => item !== option)
            : [...selectedOptions, option]

        setSelectedOptions(newOptions)
    }


    const clean = (e)=>{
        let newArr = [];
        const arr =[]

        e?.map((el)=>{ arr.push(el.value) })

        selectedOptions?.map((elem)=>{
            !arr.includes(elem) && newArr.push(elem)
        })
        setSelectedOptions(newArr)


    }



    return (
        <>
            {filter.type === "checkbox" ? (
                <div className='search-menu-filter-block'>
                    <div className='search-menu-filter-block-top'>
                        <h4>{filter.title}</h4>
                        <div
                            className={`search-menu-filter-block-reset ${
                                selectedOptions?.length > 0 ? "" : "disable"
                            }`}
                            // onClick={() => setSelectedOptions([])}
                          onClick={()=>clean(filter.options)}
                        >
                            сбросить
                        </div>
                    </div>
                    <div className='search-menu-filter-block-bottom'>
                        {filter.options.map((option) => (
                            <SearchMenuFilterBlockItem
                                key={option.label}
                                option={option}
                                isSelected={selectedOptions.includes(
                                    option?.value
                                )}
                                toggleOption={() => toggleOption(option?.value)}
                            />
                        ))}
                    </div>
                </div>
            ) : (
                <div style={{
                    marginBottom: px(19),
                }} className='search-menu-filter-block-game'>
                    {filter.options.map((option, index) => {
                        const isChecked =
                            selectedOption == null
                                ? index === 0
                                : selectedOption === option?.value

                        return (
                          <div
                            key={option.label}
                            className={`search-menu-filter-block-game-item ${
                              isChecked ? 'selected' : ''
                            }`}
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
    )
}
