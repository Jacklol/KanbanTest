import React from "react"
import { ResultsListItem } from "./results-list-item"
import SearchInput from "./search-input"
import RoundedReturn from "./rounded-return"

export const ResultsList = ({
    resultsListItems,
    setResultsListOpen,
    searchInputOpen,
    searchResult,
    setSearchInputOpen,
    searchValue,
    setSearchValue,
}) => {
    return (
        <div className='results-list-container-overflow'>
            <div className='results-list-container'>
                <div
                    className='close-popup-line'
                    onClick={() => setResultsListOpen(false)}
                >
                    <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='30'
                        height='4'
                        viewBox='0 0 30 4'
                    >
                        <line
                            id='Линия_141'
                            data-name='Линия 141'
                            x2='30'
                            transform='translate(0 2)'
                            fill='none'
                            stroke='#000'
                            stroke-width='4'
                            opacity='0.298'
                        ></line>
                    </svg>
                </div>
                <div className='results-list-content'>
                    {resultsListItems?.data?.map((resultsListItem, key) => {
                        return (
                            <ResultsListItem
                                key={key}
                                resultsListItem={resultsListItem}
                            />
                        )
                    })}
                </div>
            </div>
            <RoundedReturn setSearchInputOpen={setResultsListOpen} />
        </div>
    )
}

export default ResultsList
