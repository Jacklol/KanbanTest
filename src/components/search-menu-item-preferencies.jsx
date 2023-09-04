import React, { useState } from "react"
import CloseArrowSvg from "../assets/svgs/close-arrow"
import { SearchMenuItemPreferenciesSelect } from "./search-menu-item-preferencies-select"
import Button from "./button"

export const SearchMenuItemPreferencies = ({ setPreferenciesOpen }) => {
    const searchMenuItemPreferenciesOptions = {
        countries: ["Россия", "Беларусь", "Казахстан"],
        regions: [
            "Могилевская область",
            "Брестская область",
            "Минская область",
        ],
        languages: ["Русский", "Белоруский", "Казахский"],
        currency: ["Рубль", "Евро", "Доллар"],
    }
    const searchMenuItemPreferenciesSelects = [
        {
            title: "Страна",
            value: "Россия",
            options: searchMenuItemPreferenciesOptions.countries,
        },
        {
            title: "Регион",
            value: "Московская область",
            options: searchMenuItemPreferenciesOptions.regions,
        },
        {
            title: "Язык",
            value: "Русский",
            options: searchMenuItemPreferenciesOptions.languages,
        },
        {
            title: "Валюта",
            value: "Рубль (цены без .00 и ₽)",
            options: searchMenuItemPreferenciesOptions.currency,
        },
    ]

    return (
        <div className='search-menu-item-preferencies'>
            <div
                className='search-menu-item-preferencies-close'
                onClick={() => setPreferenciesOpen(false)}
            >
                <CloseArrowSvg />
            </div>
            <div className='search-menu-item-preferencies-overflow'>
                <div className='search-menu-item-preferencies-container'>
                    <h2>Предпочтения</h2>
                    <div className='search-menu-item-preferencies-inputs'>
                        {searchMenuItemPreferenciesSelects.map(
                            (searchMenuItemPreferenciesSelect, index) => (
                                <SearchMenuItemPreferenciesSelect
                                    key={index}
                                    title={
                                        searchMenuItemPreferenciesSelect.title
                                    }
                                    value={
                                        searchMenuItemPreferenciesSelect.value
                                    }
                                    options={
                                        searchMenuItemPreferenciesSelect.options
                                    }
                                    arrowDown
                                />
                            )
                        )}
                    </div>
                    <Button className='search-menu-item-submit'>
                        Применить
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default SearchMenuItemPreferencies
