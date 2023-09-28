import React, { useEffect, useState } from "react"
import CloseArrowSvg from "../assets/svgs/close-arrow"
import { SearchMenuItemPreferencesSelect } from "./search-menu-item-preferences-select"
import Button from "./button"
import { countriesDataArray } from "../data/countries"
import usePosition from './../hooks/usePosition';

export const SearchMenuItemPreferences = ({
    setPreferencesOpen,
    setSelectedPreferences,
}) => {
    const [selectedCountry, setSelectedCountry] = useState(
        countriesDataArray[0].countryName
    )
    const [selectedRegion, setSelectedRegion] = useState("")
    const [selectedCurrency, setSelectedCurrency] = useState("")
    const [selectedLanguage, setSelectedLanguage] = useState("")
    const { position, error } = usePosition()
  
    const getCountryData = (selectedCountry) => {
        return countriesDataArray.find(
            (country) => country.countryName === selectedCountry
        )
    }
    const selectedCountryData = getCountryData(selectedCountry)
    useEffect(() => {
        setSelectedRegion(selectedCountryData.regions[0].name)
        setSelectedLanguage(selectedCountryData.languages[0].name)
        setSelectedCurrency(selectedCountryData.currencies[0].name)
    }, [selectedCountry, selectedCountryData])
    const [showSelect, setShowSelect] = useState(false)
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
                            options={countriesDataArray.map(
                                (country) => country.countryName
                            )}
                            arrowDown
                            selectedCountry={selectedCountry}
                            onSelect={(value) => setSelectedCountry(value)}
                            showSelect={showSelect}
                            setShowSelect={setShowSelect}
                        />
                        {selectedCountry && (
                            <SearchMenuItemPreferencesSelect
                                title='Регион'
                                options={selectedCountryData.regions.map(
                                    (region) => region.name
                                )}
                                selectedRegion={selectedRegion}
                                arrowDown
                                onSelect={(value) => setSelectedRegion(value)}
                                showSelect={showSelect}
                                setShowSelect={setShowSelect}
                            />
                        )}

                        <SearchMenuItemPreferencesSelect
                            title='Язык'
                            options={selectedCountryData.languages.map(
                                (language) => language.name
                            )}
                            selectedLanguage={selectedLanguage}
                            arrowDown
                            onSelect={(value) => setSelectedLanguage(value)}
                            showSelect={showSelect}
                            setShowSelect={setShowSelect}
                        />
                        <SearchMenuItemPreferencesSelect
                            title='Валюта'
                            options={selectedCountryData.currencies.map(
                                (currency) => currency.name
                            )}
                            selectedCurrency={selectedCurrency}
                            arrowDown
                            onSelect={(value) => setSelectedCurrency(value)}
                            showSelect={showSelect}
                            setShowSelect={setShowSelect}
                        />
                    </div>
                    <Button
                        className='search-menu-item-submit'
                        onClick={() => {
                            setSelectedPreferences({
                                country: selectedCountry,
                                currency: selectedCurrency,
                                iconUrl: selectedCountryData.iconUrl,
                                svgUrl:selectedCountryData?.svgUrl,

                            })
                            setPreferencesOpen(false)
                        }}
                    >
                        Применить
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default SearchMenuItemPreferences
