import React from "react"
import ExternalLink from "./ExternalLink"
import ad2Image from "./../assets/images/ad-2.png"
const SearchInputResultsNoItem = () => {
    return (
        <div className='search-input-results'>
            <p className='no-items'>Ничего не найдено</p>
            <section className='home__ad home__ad--2'>
                <div className='container'>
                    <ExternalLink href='https://https://yudginstudio.by'>
                        <img
                            src={ad2Image}
                            className='home__ad-image'
                            alt='home-ad-2'
                        />
                    </ExternalLink>
                </div>
            </section>
        </div>
    )
}

export default SearchInputResultsNoItem
