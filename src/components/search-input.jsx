import React, { useEffect, useRef } from "react"
import Input from "./input"
import SearchSvg from "../assets/svgs/search"
import { SearchInputResults } from "./search-input-results"

export const SearchInput = ({
    searchInputOpen,
    searchInputResult,
    setSearchInputOpen,
    searchValue,
    setSearchValue,
}) => {
    const wrapperRef = useRef(null)

    const useOutsideAlerter = () => {
        useEffect(() => {
            function handleClickOutside(event) {
                if (
                    wrapperRef.current &&
                    !wrapperRef.current.contains(event.target)
                ) {
                    setSearchInputOpen(false)
                }
            }

            document.addEventListener("mousedown", handleClickOutside)
            return () => {
                document.removeEventListener("mousedown", handleClickOutside)
            }
        }, [])
    }

    useOutsideAlerter()

    return (
        <div className='search-input-container'>
            <div className='search-input' ref={wrapperRef}>
                <SearchSvg />
                <Input
                    placeholder='Искать...'
                    value={searchValue}
                    onChange={(e) => {
                        setSearchValue(e.target.value)
                        setSearchInputOpen(true)
                    }}
                />
            </div>
            {searchInputOpen && searchValue&& (
                <SearchInputResults
                    searchInputResults={searchInputResult}
                    setSearchInputOpen={setSearchInputOpen}
                />
            )}
        </div>
    )
}
export default SearchInput
