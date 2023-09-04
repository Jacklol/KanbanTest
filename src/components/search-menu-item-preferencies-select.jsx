import React, { useEffect, useState } from "react"
import { Select } from "./select"
import { SearchMenuItemPreferenciesOption } from "./search-menu-item-preferencies-option"

export const SearchMenuItemPreferenciesSelect = ({
    title,
    value,
    arrowDown,
    options,
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const [showScroll, setShowScroll] = useState(false)
    const [optionStates, setOptionStates] = useState(
        options.map(() => false) // Создаем массив состояний для каждой опции, изначально все закрыты
    )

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
    }

    return (
        <Select
            className='search-menu-item-preferencies-select'
            onClick={() => setIsOpen(!isOpen)}
        >
            <div className='search-menu-item-preferencies-select-container'>
                {title && <p>{title}</p>}
                {value && <h3>{value}</h3>}
                {arrowDown && (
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
                )}
            </div>
            {isOpen && (
                <div
                    className={`search-menu-item-preferencies-options-overflow ${
                        showScroll ? "scroll" : ""
                    }`}
                >
                    {options.map((option, index) => (
                        <SearchMenuItemPreferenciesOption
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
