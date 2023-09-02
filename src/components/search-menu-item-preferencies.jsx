import React from "react"
import CloseArrowSvg from "../assets/svgs/close-arrow"
import { SearchMenuItemPreferenciesSelect } from "./search-menu-item-preferencies-select"
import Button from "./button"

export const SearchMenuItemPreferencies = ({ setPreferenciesOpen }) => {
    const searchMenuItemPreferenciesSelects = [
        { title: "Страна", value: "Россия" },
        { title: "Регион", value: "Московская область" },
        { title: "Язык", value: "Русский" },
        { title: "Валюта", value: "Рубль (цены без .00 и ₽)" },
    ]
    console.log(searchMenuItemPreferenciesSelects)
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
                            (searchMenuItemPreferenciesSelect) => (
                                <SearchMenuItemPreferenciesSelect
                                    title={
                                        searchMenuItemPreferenciesSelect.title
                                    }
                                    value={
                                        searchMenuItemPreferenciesSelect.value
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
