import React from "react"
import RoundedButton from "./rounded-button"

export const ReturnButton = () => {
    return (
        <RoundedButton bgColor='rgba(255, 255, 255, 0.16)' bgShadow>
            <svg
                xmlns='http://www.w3.org/2000/svg'
                width='11.61'
                height='19.762'
                viewBox='0 0 11.61 19.762'
                className='return-button'
            >
                <path
                    id='Контур_525'
                    d='M112.773,9.11,103.978.316a1.083,1.083,0,0,0-1.529,0L101.8.963a1.082,1.082,0,0,0,0,1.529l7.385,7.385-7.393,7.393a1.084,1.084,0,0,0,0,1.529l.648.647a1.083,1.083,0,0,0,1.529,0l8.8-8.8a1.091,1.091,0,0,0,0-1.534Z'
                    transform='translate(113.088 19.762) rotate(180)'
                    fill='#0a84fe'
                />
            </svg>
        </RoundedButton>
    )
}

export default ReturnButton
