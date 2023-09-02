import React, { useState } from "react"
import { FooterDropdownSvg } from "../assets/svgs/footer-dropdown"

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
                <FooterDropdownSvg />
            </div>
            {isOpen && (
                <ul className='dropdown-options'>
                    {options.map((option) => (
                        <a href={option.link}>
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
