import React from "react"
import { Link } from "react-router-dom"
import ad2Image from "./../assets/images/ad-2.png"
const SearchInputResultsNoItem = () => {
    return (
        <div className='search-input-results'>
            <p className='no-items'>Ничего не найдено</p>
            <section className='home__ad home__ad--2'>
                <div className='container'>
                    <Link to='https://yudginstudio.by' target="_blank">
                        <img
                            src={ad2Image}
                            className='home__ad-image'
                            alt='home-ad-2'
                        />
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default SearchInputResultsNoItem
