import React, { useEffect, useState } from "react"
import CloseArrowSvg from "../assets/svgs/close-arrow"
import { SearchMenuItemPreferencesSelect } from "./search-menu-item-preferences-select"
import Button from "./button"

export const SearchMenuItemPreferences = ({ setPreferencesOpen }) => {
    const [countries, setCountries] = useState([])
    useEffect(() => {
        const fetchCountry = async () => {
            try {
                const request = await fetch(
                    `${process.env.REACT_APP_API_URL}/country`
                )
                const result = await request.json()
                setCountries(result)
            } catch (error) {
                console.error("Error fetching data:", error)
            }
        }
        fetchCountry()
    }, [])

    const searchMenuItemPreferencesOptions = {
        countries: countries.map((c) => c.name),
        regions: countries.map((c) => c.regions.map((r) => r.name)),
        languages: ["Русский", "Белоруский", "Казахский"],
        currency: ["Рубль", "Евро", "Доллар"],
    }

    const [selectedCountry, setSelectedCountry] = useState("Россия")
    const [selectedRegion, setSelectedRegion] = useState("Московская область")
    const [selectedLanguage, setSelectedLanguage] = useState("Русский")
    const [selectedCurrency, setSelectedCurrency] = useState("Рубль")

    const handleCountrySelect = (country) => {
        setSelectedCountry(country)
    }

    const handleRegionSelect = (region) => {
        setSelectedRegion(region)
    }

    const handleLanguageSelect = (language) => {
        setSelectedLanguage(language)
    }

    const handleCurrencySelect = (currency) => {
        setSelectedCurrency(currency)
    }

    const filteredRegions = countries.find(
        (country) => country.name === selectedCountry
    )

    return (
        <div className='search-menu-item-preferences'>
            <div
                className='search-menu-item-preferences-close'
                onClick={() => setPreferencesOpen(false)}
            >
                <CloseArrowSvg />
            </div>
            <div className='search-menu-item-preferences-overflow'>
                <div className='search-menu-item-preferences-container'>
                    <h2>Предпочтения</h2>
                    <div className='search-menu-item-preferences-inputs'>
                        <SearchMenuItemPreferencesSelect
                            title='Страна'
                            value={selectedCountry}
                            options={searchMenuItemPreferencesOptions.countries}
                            arrowDown
                            onSelect={handleCountrySelect}
                        />
                        {selectedCountry && (
                            <SearchMenuItemPreferencesSelect
                                title='Регион'
                                value={selectedRegion}
                                options={
                                    filteredRegions
                                        ? filteredRegions.regions.map(
                                              (r) => r.name
                                          )
                                        : []
                                }
                                arrowDown
                                onSelect={handleRegionSelect}
                            />
                        )}
                        <SearchMenuItemPreferencesSelect
                            title='Язык'
                            value={selectedLanguage}
                            options={searchMenuItemPreferencesOptions.languages}
                            arrowDown
                            onSelect={handleLanguageSelect}
                        />
                        <SearchMenuItemPreferencesSelect
                            title='Валюта'
                            value={selectedCurrency}
                            options={searchMenuItemPreferencesOptions.currency}
                            arrowDown
                            onSelect={handleCurrencySelect}
                        />
                    </div>
                    <Button className='search-menu-item-submit'>
                        Применить
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default SearchMenuItemPreferences
