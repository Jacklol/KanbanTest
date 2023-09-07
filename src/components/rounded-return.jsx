import React from "react"
import { RoundedReturnSvg } from "../assets/svgs/rounded-return-svg"
import RoundedButton from "./rounded-button"

export const RoundedReturn = ({ setSearchInputOpen, clearSearchInput }) => {
    return (
        <div
            className='rounded-return-container'
            onClick={() => {
                setSearchInputOpen && setSearchInputOpen(false)
                clearSearchInput && clearSearchInput()
            }}
        >
            <div className='rounded-return'>
                <RoundedButton bgShadow>
                    <RoundedReturnSvg />
                </RoundedButton>
            </div>
        </div>
    )
}

export default RoundedReturn
