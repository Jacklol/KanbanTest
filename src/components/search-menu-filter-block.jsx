import React, { useEffect, useState } from "react"
import { SearchMenuFilterBlockItem } from "./search-menu-filter-block-item"
import Checkbox from "./checkbox"
import { SearchMenuFilterGameSvg } from "./../assets/svgs/games"

export const SearchMenuFilterBlock = ({
    filter,
    handleFilterTotalOptions,
    sliderValue,
    position,
}) => {
    const [resetClickActive, setResetClickActive] = useState(false)
    const [selectedOptions, setSelectedOptions] = useState([])
    const [selectedOption, setSelectedOption] = useState(null)

    const [gameType, setGameType] = useState("sport")
    const [discount, setDiscount] = useState([])
    const [discipline, setDiscipline] = useState([])
    const [tournament, setTournament] = useState([])
    const [participant, setParticipant] = useState([])
    const [standing, setStanding] = useState([])
    const [direction, setDirection] = useState([])
    const [ball, setBall] = useState([])
    const [price, setPrice] = useState([])
    const [service, setService] = useState([])

    const stateMapping = {
        discount: { state: discount, setState: setDiscount },
        discipline: { state: discipline, setState: setDiscipline },
        tournament: { state: tournament, setState: setTournament },
        participant: { state: participant, setState: setParticipant },
        standing: { state: standing, setState: setStanding },
        direction: { state: direction, setState: setDirection },
        ball: { state: ball, setState: setBall },
        price: { state: price, setState: setPrice },
        service: { state: service, setState: setService },
        gameType: { state: gameType, setState: setGameType },
        location: {
            prefferedDistance: sliderValue,
            currentLat: position ? position.latitude : "",
            currentLon: position ? position.longitude : "",
        },
    }

    const toggleOption = (option) => {
        if (selectedOptions.includes(option)) {
            setSelectedOptions(
                selectedOptions.filter((item) => item !== option)
            )
        } else {
            setSelectedOptions([...selectedOptions, option])
        }
        const stateInfo = stateMapping[filter.value]
        if (!stateInfo) {
            return
        }

        const { state, setState } = stateInfo
        if (state.includes(option.value)) {
            setState(state.filter((item) => item !== option.value))
        } else {
            setState([...state, option.value])
        }
        if (selectedOptions.length > 0) {
            setResetClickActive(true)
        } else {
            setResetClickActive(false)
        }
        handleFilterTotalOptions(stateMapping)
    }

    const handleOptionClick = (option) => {
        setSelectedOption(option)
        handleFilterTotalOptions(stateMapping)
    }

    const handleResetClick = () => {
        setSelectedOption(null)
        setSelectedOptions([])

        if (stateMapping[filter.value]) {
            const { setState } = stateMapping[filter.value]
            setState([])
        }
        setResetClickActive(false)
        handleFilterTotalOptions(stateMapping)
    }

    return (
        <>
            {filter.type === "checkbox" ? (
                <div className='search-menu-filter-block'>
                    <div className='search-menu-filter-block-top'>
                        <h4>{filter.title}</h4>
                        <div
                            className={`search-menu-filter-block-reset ${
                                resetClickActive ? "" : "disable"
                            }`}
                            onClick={handleResetClick}
                        >
                            сбросить
                        </div>
                    </div>
                    <div className='search-menu-filter-block-bottom'>
                        {filter.options.map((option) => (
                            <SearchMenuFilterBlockItem
                                key={option.label}
                                option={option}
                                isSelected={selectedOptions.includes(option)}
                                toggleOption={() => toggleOption(option)}
                            />
                        ))}
                    </div>
                </div>
            ) : (
                <div className='search-menu-filter-block-game'>
                    {filter.options.map((option, index) => {
                        const isChecked =
                            selectedOption === option ||
                            (index === 0 && selectedOption === null)
                        return (
                            <div
                                key={option.label}
                                className={`search-menu-filter-block-game-item ${
                                    isChecked ? "selected" : ""
                                }`}
                                onClick={() => {
                                    handleOptionClick(option)
                                    setGameType(option.value)
                                }}
                            >
                                <div className='search-menu-filter-block-game-content'>
                                    <div className='search-menu-filter-block-game-svg'>
                                        <SearchMenuFilterGameSvg />
                                    </div>
                                    <div>
                                        <h3>{filter.title}</h3>
                                        <p>{option.label}</p>
                                    </div>
                                </div>
                                <Checkbox checked={isChecked} />
                            </div>
                        )
                    })}
                </div>
            )}
        </>
    )
}
