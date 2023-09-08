import React from "react"

export const Input = ({ onChange, toggleLockClass, className, ...props }) => {
    return (
        <input
            {...props}
            className={`input ${className}`}
            readOnly={props.readOnly ? true : false}
            onClick={toggleLockClass}
            onChange={onChange}
        />
    )
}

export default Input
