import React, { useEffect, useState } from "react"
import { Button } from "./button"
import { SearchMenuFilterBlock } from "./search-menu-filter-block"
import RangeSlider from "./range-slider"
import usePosition from "../hooks/usePosition"

export const SearchMenuItemFilter = ({
    selectedItem,
    setSearchMenuOpen,
    setResultsListItems,
    resultsListItems,
    setResultsListOpen,
}) => {
    const { position, error } = usePosition()
    const getDefaultStateMapping = () => ({
        discount: [],
        discipline: [],
        tournament: [],
        participant: [],
        standing: [],
        direction: [],
        ball: [],
        price: [],
        service: [],
        gameType: "sport",
        location: {
            preferredDistance: 200,
            currentLat: position ? position.latitude : 0,
            currentLon: position ? position.longitude : 0,
        },
    })
    const [filterTotalOptions, setFilterTotalOptions] = useState(
        getDefaultStateMapping
    )
    useEffect(() => {
        setFilterTotalOptions({
            ...filterTotalOptions,
            location: {
                ...filterTotalOptions?.location,
                currentLat: position && position.latitude,
                currentLon: position && position.longitude,
            },
            eventType: selectedItem.eventType,
        })
    }, [position])
    const requestObject = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ skip: 0, take: 100, where: filterTotalOptions }),
    }
    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_URL}/event`, requestObject)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("response isn't Ok")
                }
                return response.json()
            })
            .then((data) => {
                setResultsListItems(data)
            })
            .catch((error) => {
                console.error(error)
            })
    }, [filterTotalOptions])
    const [isFiltersSelected, setIsFiltersSelected] = useState(false)
    useEffect(() => {
        const hasSelectedFilters = Object.values(filterTotalOptions).some(
            (value) => {
                if (Array.isArray(value)) {
                    return value?.length > 0
                }
                return false
            }
        )
        setIsFiltersSelected(hasSelectedFilters)
    }, [filterTotalOptions])

    return (
        <div className='search-menu-item-filter-container'>
            <div
                className='search-menu-item-filter-close'
                onClick={() => {
                    setSearchMenuOpen(false)
                }}
            >
                <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='11.61'
                    height='19.762'
                    viewBox='0 0 11.61 19.762'
                >
                    <path
                        id='Контур_72'
                        data-name='Контур 72'
                        d='M112.773,9.11,103.978.316a1.083,1.083,0,0,0-1.529,0L101.8.963a1.082,1.082,0,0,0,0,1.529l7.385,7.385-7.393,7.393a1.084,1.084,0,0,0,0,1.529l.648.647a1.083,1.083,0,0,0,1.529,0l8.8-8.8a1.091,1.091,0,0,0,0-1.534Z'
                        transform='translate(113.088 19.762) rotate(180)'
                        fill='#0a84fe'
                    />
                </svg>
            </div>
            <div className='search-menu-item-filter-overflow'>
                <div className='search-menu-item-filter-content'>
                    <h2>{selectedItem.title}</h2>
                    {position && (
                        <div className='search-menu-item-filter-horiz-slider'>
                            <div className='search-menu-item-filter-horiz-slider-data'>
                                <div>
                                    <p>
                                        {
                                            filterTotalOptions?.location
                                                ?.preferredDistance
                                        }
                                    </p>
                                    <span>км</span>
                                </div>
                                <div>
                                    <p>{resultsListItems?.data?.length}</p>
                                    <span>шт.</span>
                                </div>
                            </div>
                            <RangeSlider
                                min={0}
                                marks={[500]}
                                max={600}
                                value={
                                    filterTotalOptions?.location
                                        ?.preferredDistance
                                }
                                onChange={(preferredDistance) =>
                                    setFilterTotalOptions({
                                        ...filterTotalOptions,
                                        location: {
                                            ...filterTotalOptions?.location,
                                            preferredDistance,
                                        },
                                    })
                                }
                            />
                        </div>
                    )}
                    <div className='search-menu-item-filter-items'>
                        {selectedItem?.filters?.map((filter) => {
                            return (
                                <SearchMenuFilterBlock
                                    key={filter?.value}
                                    filter={filter}
                                    onChange={(selected) => {
                                        setFilterTotalOptions({
                                            ...filterTotalOptions,
                                            [filter?.value]: selected,
                                        })
                                    }}
                                    position={position}
                                />
                            )
                        })}
                    </div>
                    <Button
                        onClick={() => setResultsListOpen(true)}
                        disabled={!isFiltersSelected}
                    >
                        Применить
                    </Button>
                </div>
            </div>
        </div>
    )
}
