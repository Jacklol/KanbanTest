import React from "react"
import { px } from '../constants/Px/index'

export const Button = ({
    className,
    style,
    onClick,
    mail,
    children,
    disabled,
  color,
  bgColor,
  fontSize,
  lineHeight,
  fontWeight,
  height,
                         bgColorHover,
                         bgColorActive,
  bgColorDisabled,
                         bgOpacityDisabled,
  bgDisabledHover,
                         bgDisabledActive,
    ...props
}) => {
    return (
        <button
            {...props}
            className={`button ${className || ""} font-${fontWeight || 'normal'} text-${color || '#fff'} bg-${bgColor || '#0a84fe'}
            hover:bg-${bgColorHover || '#087bef'} active:bg-${bgColorActive || '#087bef'} disabled:bg-${bgColorDisabled || '#0a84fe'} disabled:opacity-${bgOpacityDisabled || '50'} disabled:hover:bg-${ bgDisabledHover || '#0a84fe'}
            disabled:active:bg-${ bgDisabledActive || '#0a84fe'}`}
            style={{
              fontSize:px(fontSize || 20),
              lineHeight:px(lineHeight || 26),
              height:px(height || 50)

            }
        }
            onClick={onClick}
            disabled={disabled}

        >
            {mail && (
                <svg
                    id='mail'
                    xmlns='http://www.w3.org/2000/svg'
                    width='19.393'
                    height='12.929'
                    viewBox='0 0 19.393 12.929'
                    className='button__icon'
                >
                    <g id='Сгруппировать_148' data-name='Сгруппировать 148'>
                        <path
                            id='Контур_84'
                            data-name='Контур 84'
                            d='M18.4,85.333H.995A1,1,0,0,0,0,86.328v10.94a1,1,0,0,0,.995.995H18.4a1,1,0,0,0,.995-.995V86.328A1,1,0,0,0,18.4,85.333Zm-.373.746L10.269,91.9a1.04,1.04,0,0,1-1.144,0L1.368,86.079Zm-4.143,6.2L18.109,97.5l.014.014H1.27l.014-.014,4.227-5.221a.373.373,0,0,0-.58-.469L.746,96.982V86.545l7.931,5.949a1.78,1.78,0,0,0,2.039,0l7.931-5.949V96.982l-4.185-5.17a.373.373,0,0,0-.58.469Z'
                            transform='translate(0 -85.333)'
                            fill='#fff'
                        />
                    </g>
                </svg>
            )}
            {children}
        </button>
    )
}

export default Button
