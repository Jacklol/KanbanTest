import React from "react"
import RoundedButton from "./rounded-button"

export const FavoriteButton = () => {
    return (
        <RoundedButton bgColor='rgba(255, 255, 255)' bgShadow>
            <svg
                xmlns='http://www.w3.org/2000/svg'
                width='27.5'
                height='26.233'
                viewBox='0 0 27.5 26.233'
                className='favorite'
            >
                <path
                    id='Контур_327'
                    data-name='Контур 327'
                    d='M27.461,21.755a.806.806,0,0,0-.65-.548l-8.525-1.239-3.813-7.725a.806.806,0,0,0-1.445,0L9.215,19.968.69,21.207a.806.806,0,0,0-.446,1.374l6.169,6.013L4.956,37.085a.806.806,0,0,0,1.169.849l7.625-4.009,7.625,4.009a.806.806,0,0,0,1.169-.849l-1.456-8.491,6.169-6.013A.806.806,0,0,0,27.461,21.755Zm-7.8,5.981a.805.805,0,0,0-.232.713l1.252,7.3L14.125,32.3a.806.806,0,0,0-.75,0L6.82,35.748l1.252-7.3a.806.806,0,0,0-.232-.713l-5.3-5.169L9.866,21.5a.806.806,0,0,0,.607-.441L13.75,14.42l3.278,6.641a.806.806,0,0,0,.607.441l7.329,1.065Z'
                    transform='translate(0 -11.794)'
                    fill='#0a84fe'
                />
            </svg>
        </RoundedButton>
    )
}

export default FavoriteButton
