import React, { useEffect, useState } from "react"
import { ClosePopupLine } from "../assets/svgs/close-popup-line"
import SearchInput from "./search-input"
import { SearchMenu } from "./search-menu"
import { SearchMenuItemPreferences } from "./search-menu-item-preferences"
import RoundedReturn from "./rounded-return"

export const Search = ({ setShowSearch }) => {
    const [preferencesOpen, setPreferencesOpen] = useState(false)
    const [searchInputOpen, setSearchInputOpen] = useState(false)
    const [searchValue, setSearchValue] = useState("")
    const [discountTypes, setDiscountTypes] = useState([])
    const [disciplineTypes, setDisciplineTypes] = useState([])
    const [tournamentTypes, setTournamentTypes] = useState([])
    const [participantTypes, setParticipantTypes] = useState([])
    const [standingTypes, setStandingTypes] = useState([])
    const [directionTypes, setDirectionTypes] = useState([])
    const [ballTypes, setBallTypes] = useState([])
    const [servicesType, setServicesType] = useState([])
    useEffect(() => {
        const fetchDiscountType = async () => {
            const request = await fetch(
                `${process.env.REACT_APP_API_URL}/discount-type`
            )
            const result = await request.json()
            setDiscountTypes(result)
        }
        fetchDiscountType()
        const fetchDisciplineType = async () => {
            const request = await fetch(
                `${process.env.REACT_APP_API_URL}/discipline-type`
            )
            const result = await request.json()
            setDisciplineTypes(result)
        }
        fetchDisciplineType()
        const fetchTournamentType = async () => {
            const request = await fetch(
                `${process.env.REACT_APP_API_URL}/tournament-type`
            )
            const result = await request.json()
            setTournamentTypes(result)
        }
        fetchTournamentType()
        const fetchParticipantType = async () => {
            const request = await fetch(
                `${process.env.REACT_APP_API_URL}/participant-type`
            )
            const result = await request.json()
            setParticipantTypes(result)
        }
        fetchParticipantType()
        const fetchStandingType = async () => {
            const request = await fetch(
                `${process.env.REACT_APP_API_URL}/standing-type`
            )
            const result = await request.json()
            setStandingTypes(result)
        }
        fetchStandingType()
        const fetchDirectionType = async () => {
            const request = await fetch(
                `${process.env.REACT_APP_API_URL}/direction-type`
            )
            const result = await request.json()
            setDirectionTypes(result)
        }
        fetchDirectionType()
        const fetchBallType = async () => {
            const request = await fetch(
                `${process.env.REACT_APP_API_URL}/ball-type`
            )
            const result = await request.json()
            setBallTypes(result)
        }
        fetchBallType()
        const fetchServiceType = async () => {
            const request = await fetch(
                `${process.env.REACT_APP_API_URL}/ball-type`
            )
            const result = await request.json()
            setServicesType(result)
        }
        fetchServiceType()
    }, [])

    const clearSearchInput = () => {
        setSearchValue("")
    }
    const searchInputResults = [
        {
            // svg: <SearchMenuItemGamesSvg />,
            title: "Москоу Кантри Клаб",
            location: "Г. о. Красногорск, р. п. Н…",
        },
        {
            // svg: <SearchMenuItemEducationSvg />,
            title: "Сколково гольф",
            location: "Московская область",
        },
        {
            // svg: <SearchMenuItemTourSvg />,
            title: "Емельян Пугачев",
            location: "Воронежская губерния",
        },
        {
            // svg: <SearchMenuItemTournamentSvg />,
            title: "Спортакиада сильнейш…",
            location: "Тверская область, д. Ле…",
        },
    ]

    return (
        <div className='search-container'>
            <ClosePopupLine setShowSearch={setShowSearch} />
            <div className='search'>
                <div className='search-container-overflow'>
                    <SearchInput
                        searchInputOpen={searchInputOpen}
                        searchInputResults={searchInputResults}
                        setSearchInputOpen={setSearchInputOpen}
                        searchValue={searchValue}
                        setSearchValue={setSearchValue}
                    />
                    <SearchMenu setPreferencesOpen={setPreferencesOpen} />
                </div>
            </div>
            {preferencesOpen && (
                <SearchMenuItemPreferences
                    setPreferencesOpen={setPreferencesOpen}
                />
            )}
            {searchInputOpen && (
                <RoundedReturn
                    setSearchInputOpen={setSearchInputOpen}
                    clearSearchInput={clearSearchInput}
                />
            )}
        </div>
    )
}

export default Search
