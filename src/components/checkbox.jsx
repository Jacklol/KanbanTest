import React from "react"

export const Checkbox = ({ className, label, checked, onChange, isChecked, ...props }) => {
    console.log('isChecked', isChecked)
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
                    className={`checkbox-label-${isChecked?'checked': 'text'}`}
                    dangerouslySetInnerHTML={{ __html: label }}
                ></span>
            )}
        </label>
    )
}

export default Checkbox
