import React from "react"

export const Checkbox = ({ className, label, checked, onChange, ...props }) => {
    return (
        <label className={`checkbox-label ${className || ""}`}>
            <input
                {...props}
                type='checkbox'
                className='checkbox-input'
                checked={checked}
                onChange={onChange}
            />
            <span className='checkbox-custom'></span>
            {label && (
                <span
                    className='checkbox-label-text'
                    dangerouslySetInnerHTML={{ __html: label }}
                ></span>
            )}
        </label>
    )
}

export default Checkbox
