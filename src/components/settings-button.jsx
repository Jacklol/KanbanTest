import React from "react"
import RoundedButton from "./rounded-button"

export const SettingsButton = ({
    setShowAdd,
    setShowSearch,
    toggleLockClass,
}) => {
    return (
        <RoundedButton
            bgColor='#39CA1C'
            bgShadow
            onClick={() => {
                setShowAdd(true)
                setShowSearch(true)
                toggleLockClass(true)
            }}
        >
            <svg
                xmlns='http://www.w3.org/2000/svg'
                width='20'
                height='19'
                viewBox='0 0 20 19'
                className='settings-button'
            >
                <g id='Сгруппировать_521' transform='translate(-110 -66)'>
                    <g
                        id='Эллипс_116'
                        transform='translate(127 85) rotate(180)'
                        fill='none'
                        stroke='#fff'
                        strokeWidth='2'
                    >
                        <circle cx='4' cy='4' r='4' stroke='none' />
                        <circle cx='4' cy='4' r='3' fill='none' />
                    </g>
                    <g
                        id='Прямоугольник_384'
                        data-name='Прямоугольник 384'
                        transform='translate(110 80)'
                        fill='#fff'
                        stroke='#fff'
                        strokeWidth='1'
                    >
                        <rect width='10' height='2' rx='1' stroke='none' />
                        <rect
                            x='0.5'
                            y='0.5'
                            width='9'
                            height='1'
                            rx='0.5'
                            fill='none'
                        />
                    </g>
                    <g
                        id='Прямоугольник_385'
                        transform='translate(126 80)'
                        fill='#fff'
                        stroke='#fff'
                        strokeWidth='1'
                    >
                        <rect width='4' height='2' rx='1' stroke='none' />
                        <rect
                            x='0.5'
                            y='0.5'
                            width='3'
                            height='1'
                            rx='0.5'
                            fill='none'
                        />
                    </g>
                    <g
                        id='Эллипс_117'
                        transform='translate(113 66)'
                        fill='none'
                        stroke='#fff'
                        strokeWidth='2'
                    >
                        <circle cx='4' cy='4' r='4' stroke='none' />
                        <circle cx='4' cy='4' r='3' fill='none' />
                    </g>
                    <g
                        id='Прямоугольник_386'
                        transform='translate(130 71) rotate(180)'
                        fill='#fff'
                        stroke='#fff'
                        strokeWidth='1'
                    >
                        <rect width='10' height='2' rx='1' stroke='none' />
                        <rect
                            x='0.5'
                            y='0.5'
                            width='9'
                            height='1'
                            rx='0.5'
                            fill='none'
                        />
                    </g>
                    <g
                        id='Прямоугольник_387'
                        transform='translate(114 71) rotate(180)'
                        fill='#fff'
                        stroke='#fff'
                        strokeWidth='1'
                    >
                        <rect width='4' height='2' rx='1' stroke='none' />
                        <rect
                            x='0.5'
                            y='0.5'
                            width='3'
                            height='1'
                            rx='0.5'
                            fill='none'
                        />
                    </g>
                </g>
            </svg>
        </RoundedButton>
    )
}

export default SettingsButton
