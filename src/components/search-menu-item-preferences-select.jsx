import React, { useEffect, useState } from "react"
import { Select } from "./select"
import { SearchMenuItemPreferencesOption } from "./search-menu-item-preferences-option"

export const SearchMenuItemPreferencesSelect = ({
    title,
    value,
    arrowDown,
    options,
    onSelect,
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const [showScroll, setShowScroll] = useState(false)
    const [optionStates, setOptionStates] = useState(options.map(() => false))
    const [selectedOption, setSelectedOption] = useState(value)

    useEffect(() => {
        if (options.length > 2) {
            setShowScroll(true)
        } else {
            setShowScroll(false)
        }
    }, [options])

    const handleOptionClick = (index) => {
        const newOptionStates = optionStates.map((_, i) => i === index)
        setOptionStates(newOptionStates)
        const selectedValue = options[index]
        setSelectedOption(selectedValue)
        setIsOpen(false)
        onSelect(selectedValue)
    }

    return (
        <Select
            className='search-menu-item-preferences-select'
            onClick={() => setIsOpen(!isOpen)}
        >
            <div className='search-menu-item-preferences-select-container'>
                {title && <p>{title}</p>}
                {/* Отобразите выбранную опцию прямо здесь */}
                {selectedOption ? <h3>{selectedOption}</h3> : <h3>{value}</h3>}
                {arrowDown && (
                    <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='8'
                        height='6'
                        viewBox='0 0 8 6'
                        className={`arrow-down ${isOpen ? "open" : ""}`}
                    >
                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='8'
                            height='6'
                            viewBox='0 0 8 6'
                            className={`arrow-down ${isOpen ? "open" : ""}`}
                        >
                            <g
                                id='down-arrow'
                                transform='translate(-2.247 -55.333)'
                            >
                                <g
                                    id='Сгруппировать_37'
                                    transform='translate(2.247 55.333)'
                                >
                                    <path
                                        id='Контур_29'
                                        d='M0,53.333l4,6,4-6Z'
                                        transform='translate(0 -53.333)'
                                    />
                                </g>
                            </g>
                        </svg>
                    </svg>
                )}
            </div>
            {isOpen && (
                <div
                    className={`search-menu-item-preferences-options-overflow ${
                        showScroll ? "scroll" : ""
                    }`}
                >
                    {options.map((option, index) => (
                        <SearchMenuItemPreferencesOption
                            key={index}
                            option={option}
                            isOpen={optionStates[index]}
                            onClick={() => handleOptionClick(index)}
                        />
                    ))}
                </div>
            )}
        </Select>
    )
}
