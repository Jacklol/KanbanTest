import React, { useState } from "react"
import { FooterDropdownSvg } from "../assets/svgs/footer-dropdown"
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';
import { px } from '../constants/Px';

export const FooterDropdown = ({ options, label }) => {
    const [isOpen, setIsOpen] = useState(false)
    const handleOptionClick = (option) => {
        setIsOpen(false)
    }
    return (
        <div className={`dropdown-container ${isOpen ? "active" : ""}`}>
            <div
                className={`dropdown-header ${isOpen ? "active" : ""}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                {label && <h3>{label}</h3>}
              <div  className='footer-dropdown-svg'>
                <Icon
                  type={TypesIcon.DROPDOWN}
                  width={px(12)}
                  height={px(7)}
                  viewBox={'0 0 12 7'}
                />
              </div>

            </div>
            {isOpen && (
                <ul className='dropdown-options'>
                    {options.map((option, key) => (
                        <a href={option.link} key={key}>
                            <li
                                key={option.value}
                                onClick={() => handleOptionClick(option)}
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
