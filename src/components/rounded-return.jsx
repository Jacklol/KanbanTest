import React from "react";
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import RoundedButton from "./rounded-button";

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
