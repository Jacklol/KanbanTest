import React from "react"
import { ScrollUpToTopArrowSvg } from "../assets/svgs/scroll-up-to-top-arrow"

export const ScrollUpToTopArrow = ({ scrollActive, handleScrollToTop }) => {
    const containerClass = `scroll-up-to-top-container ${
        scrollActive ? "scroll-active" : "scroll-no-active"
    }`

    return (
        <div className={containerClass} onClick={handleScrollToTop}>
            <div className='scroll-up-to-top-bg'>
                <ScrollUpToTopArrowSvg />
            </div>
        </div>
    )
}

export default ScrollUpToTopArrow
