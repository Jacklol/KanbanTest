import React from "react"
import { RoundedReturnSvg } from "../assets/svgs/rounded-return-svg"
import RoundedButton from "./rounded-button"
import { TypesIcon } from '../types/TypesIcon';
import { px } from '../constants/Px';
import { Icon } from './Icon';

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
                  <Icon
                    type={TypesIcon.ROUNDEDRETURN}
                    width={px(28.451)}
                    height={px(26.164)}
                    viewBox={'0 0 28.451 26.164'}
                  />
                </RoundedButton>
            </div>
        </div>
    )
}

export default RoundedReturn
