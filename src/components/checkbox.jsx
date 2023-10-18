import React from "react"


export const Checkbox = ({ className, label, link, subLabel, checked, onChange, isChecked, onClick,...props }) => {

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
                <div>
                {label&&
                <span                
                    className={`checkbox-label-${isChecked?'checked':'text'}`}
                    dangerouslySetInnerHTML={{ __html: label }}
                />}
                {link&&
                <span
                    onClick={onClick}
                    className={`checkbox-label-${isChecked?'underline': 'link'}`}
                    dangerouslySetInnerHTML={{ __html: link }}
                />
                }
                {subLabel&&
                 <span
                     className={`checkbox-label-${isChecked?'checked':'text'}`}
            
                    dangerouslySetInnerHTML={{ __html: subLabel }}
                />
                }
                </div>
            )}
        </label>
    )
}

export default Checkbox
