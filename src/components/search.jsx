import React, { useContext, useEffect, useState } from "react"
import { ResultsList } from "./results-list"
import RoundedReturn from "./rounded-return"
import SearchInput from "./search-input"
import { SearchMenu } from "./search-menu"
import { StateContext } from "./state-provider"
import { useDispatch, useSelector } from 'react-redux';
import { searchSelector } from '../selectors/search';
import { search } from '../actions/search';

export const Search = ({searchMenuOpen,setSearchMenuOpen,  }) => { 
    const {  selectedPreferences , resultsListOpen, setResultsListOpen } = useContext(StateContext);

    const [searchInputOpen, setSearchInputOpen] = useState(false)
    const [searchValue, setSearchValue] = useState("")
    const [resultsListItems, setResultsListItems] = useState([])

    const dispatch = useDispatch();
    const searchedData = useSelector(searchSelector)

    const clearSearchInput = () => {
        setSearchValue("")
    }

    useEffect(() => {
        dispatch(search(searchValue))
    }, [searchValue])
  
    return (
        <>
            <div className='search'>
                <div className='search-container-overflow'   >
                
                    <SearchInput
                        searchInputOpen={searchInputOpen}
                        searchInputResult={searchedData}
                        setSearchInputOpen={setSearchInputOpen}
                        searchValue={searchValue}
                        setSearchValue={setSearchValue}
                        clearSearchInput={clearSearchInput}
                    />
     
                    <SearchMenu                   
                        selectedPreferences={selectedPreferences}
                        setResultsListItems={setResultsListItems}
                        resultsListItems={resultsListItems}
                        setResultsListOpen={setResultsListOpen}
                        searchMenuOpen={searchMenuOpen}
                        setSearchMenuOpen={setSearchMenuOpen}
                    />
                </div>
            </div>
   
            {searchInputOpen && (
                <RoundedReturn
                    setSearchInputOpen={setSearchInputOpen}
                    clearSearchInput={clearSearchInput}
                />
            )}
            {resultsListOpen && (
                <ResultsList
                    resultsListItems={resultsListItems}
                    setResultsListOpen={setResultsListOpen}
                    searchInputOpen={searchInputOpen}
                    searchInputResult={searchedData}
                    setSearchInputOpen={setSearchInputOpen}
                    searchValue={searchValue}
                    setSearchValue={setSearchValue}
                />
            )}
        </>
    )
}

export default Search
