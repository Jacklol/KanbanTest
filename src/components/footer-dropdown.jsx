import React, { useState } from "react"
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';
import { px } from '../constants/Px';

export const FooterDropdown = ({ options, label,labelFontSize,labelLineHeight,optionsColorBlack,fill,paddingTop,paddingBottom,
                                 borderTop,borderBottom,color,footerIcon,value,fontSize,lineHeight}) => {
    const [isOpen, setIsOpen] = useState(false)
    const handleOptionClick = (option) => {
        setIsOpen(false)
    }


    return (
        <div className={` border-solid border-black  ${borderTop && 'border-t-[1px] border-t-opacity-30'}   dropdown-container ${isOpen ? "active" : ""}`} style={{
          paddingTop:paddingTop && px(paddingTop),
          paddingBottom:paddingBottom && px(paddingBottom),
          borderTop: !borderTop && 0,
          borderBottom: !borderBottom && 0,
          borderColor: 'rgb(0,0,0,0.3)'

        }}>
            <div
                className={` dropdown-header ${isOpen ? "active" : ""}`}

            >
                {label && <h3 style={{
                  fontSize: labelFontSize && px(labelFontSize),
                  lineHeight:labelLineHeight && px(labelLineHeight),
                  color:color && color
                }}>{label}</h3>}

              {(footerIcon || value==='icon')?
                <div  className='footer-dropdown-svg' onClick={() => setIsOpen(!isOpen)}>
                  {footerIcon? <Icon
                    type={TypesIcon.DROPDOWN}
                    width={px(12)}
                    height={px(7)}
                    viewBox={'0 0 12 7'}
                    fill={fill || 'white'}

                  />:value==='icon'?<Icon
                    width={px(8)}
                    height={px(6)}
                    viewBox='0 0 8 6'
                    type={TypesIcon.ARROWDOWN}
                  />:null }

                </div>:(value!=='icon' && <p className='font-normal' style={{
                  fontSize:px(20),
                  lineHeight:px(26)
                }}>{value}</p>)
              }



            </div>
            {isOpen && (
                <ul className='dropdown-options'>
                    {options.map((option, key) => (
                        <a href={option.link} key={key}>
                            <li
                                key={option.value}
                                onClick={() => handleOptionClick(option)}
                                className={`${optionsColorBlack?'text-[#000]':'text-[#9b9b9b]'}`}
                                style={{
                                  fontSize:fontSize && px(fontSize),
                                  lineHeight:lineHeight && px(lineHeight)
                                }}
                            >
                                {option.label}
                            </li>
                        </a>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default FooterDropdown
